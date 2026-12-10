import * as THREE from 'three';
import {
  createEchoLayerMaterial,
  createLightBeamMaterial,
  createProductMaterial,
  createShockwaveMaterial,
  createStudioFloorMaterial
} from './shaders.js';
import { HyperMotionParticles } from './particleSystem.js';

export class CinematicSceneManager {
  constructor({ canvas, fallbackEl, onStatusChange }) {
    this.canvas = canvas;
    this.fallbackEl = fallbackEl;
    this.onStatusChange = onStatusChange || (() => {});

    this.isMobile = window.matchMedia('(max-width: 768px)').matches;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.webglSupported = false;

    this.pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.clock = new THREE.Clock();
    this.rafId = null;
    this.disposed = false;

    this.textures = [];
    this.productMeshes = [];
    this.echoMeshes = [];
    this.islandMeshes = [];
    this.processedAsset = null;

    this.accentPrimary = '#00e5ff';
    this.accentSecondary = '#8b5cf6';
    this.floorBaseColor = '#05070c';

    // Deterministic animation state controlled by GSAP & ScrollTrigger
    this.rigState = {
      camX: 0,
      camY: 0,
      camZ: 4.6,
      camFov: 40,
      camTargetX: 0,
      camTargetY: 0,
      camTargetZ: 0,
      orbitYaw: 0,
      orbitPitch: 0,
      orbitRadius: 0, // > 0 overrides camZ/camX with spherical 2.5D orbit
      shakeAmp: 0,

      prodX: 0,
      prodY: 0,
      prodZ: 0,
      prodRotX: 0,
      prodRotY: 0,
      prodRotZ: 0,
      prodScale: 1,
      prodOpacity: 1,

      depthStrength: 0.3,
      strataBurst: 0,
      explodeAmount: 0,
      impactWave: 0,
      shockDistort: 0,

      darknessReveal: 1,
      studioExposure: 1.05,
      lightSweepPos: -1.5,
      lightSweepIntensity: 0,
      rimAngle: 0.4,
      rimIntensity: 0.5,
      ledPulse: 0.4,

      beamProgress: 0,
      beamIntensity: 0,

      floorOpacity: 0,

      shockProgress: 0,
      shockIntensity: 0,

      burstAmount: 0,
      radialShock: 0,
      streakIntensity: 0,
      ambientOpacity: 0.45
    };

    this._initRenderer();
    this._bindEvents();
    this._startLoop();
  }

  _initRenderer() {
    try {
      const gl =
        this.canvas.getContext('webgl2', { alpha: true, antialias: !this.isMobile, powerPreference: 'high-performance' }) ||
        this.canvas.getContext('webgl', { alpha: true, antialias: !this.isMobile, powerPreference: 'high-performance' });
      if (!gl) {
        throw new Error('WebGL context unavailable');
      }

      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        context: gl,
        alpha: true,
        antialias: !this.isMobile,
        powerPreference: 'high-performance'
      });

      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.updateViewportMetrics();

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 40);
      this.camera.position.set(0, 0, 4.6);

      // Studio environment groups
      this.stageGroup = new THREE.Group();
      this.productPivot = new THREE.Group();
      this.explosionGroup = new THREE.Group();
      this.productPivot.add(this.explosionGroup);
      this.stageGroup.add(this.productPivot);
      this.scene.add(this.stageGroup);

      // Scene 01 Thin Cyan Light Beam
      this.beamMaterial = createLightBeamMaterial(this.accentPrimary);
      this.beamGeometry = new THREE.PlaneGeometry(8.5, 0.42, 1, 1);
      this.beamMesh = new THREE.Mesh(this.beamGeometry, this.beamMaterial);
      this.beamMesh.position.set(0, 0, -0.35);
      this.stageGroup.add(this.beamMesh);

      // Scene 03 Reflective Studio Floor
      this.floorMaterial = createStudioFloorMaterial(
        this.accentPrimary,
        this.accentSecondary,
        this.floorBaseColor
      );
      this.floorGeometry = new THREE.PlaneGeometry(7.2, 7.2, 1, 1);
      this.floorMesh = new THREE.Mesh(this.floorGeometry, this.floorMaterial);
      this.floorMesh.rotation.x = -Math.PI / 2;
      this.floorMesh.position.set(0, -1.25, 0);
      this.stageGroup.add(this.floorMesh);

      // Scene 04 Energy Shockwave Disc
      this.shockwaveMaterial = createShockwaveMaterial(this.accentPrimary, this.accentSecondary);
      this.shockwaveGeometry = new THREE.PlaneGeometry(5.6, 5.6, 1, 1);
      this.shockwaveMesh = new THREE.Mesh(this.shockwaveGeometry, this.shockwaveMaterial);
      this.shockwaveMesh.position.set(0, 0, -0.2);
      this.stageGroup.add(this.shockwaveMesh);

      // Particle & Light-Streak System
      this.particles = new HyperMotionParticles({
        isMobile: this.isMobile,
        primaryColor: this.accentPrimary,
        secondaryColor: this.accentSecondary
      });
      this.stageGroup.add(this.particles.group);

      this.webglSupported = true;
      if (this.fallbackEl) this.fallbackEl.hidden = true;
      this.canvas.hidden = false;
      this.onStatusChange({ webgl: true });
    } catch (err) {
      this.webglSupported = false;
      this.canvas.hidden = true;
      if (this.fallbackEl) this.fallbackEl.hidden = false;
      this.onStatusChange({ webgl: false, reason: err?.message || 'WebGL disabled' });
    }
  }

  updateViewportMetrics() {
    this.isMobile = window.matchMedia('(max-width: 768px)').matches;
    const width = window.innerWidth;
    const height = Math.max(1, window.innerHeight);

    if (this.renderer) {
      const maxDpr = this.isMobile ? 1.5 : 2;
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
      this.renderer.setSize(width, height, false);
    }

    if (this.camera) {
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
    }

    // Scale product plane gracefully so mobile portrait & desktop landscape both look intentional
    const aspect = width / height;
    this.responsiveScale = aspect < 0.75 ? 0.72 : aspect < 1.0 ? 0.84 : 1.0;
  }

  _bindEvents() {
    this._onResize = () => this.updateViewportMetrics();
    this._onPointerMove = (e) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      this.pointer.targetX = Math.max(-1, Math.min(1, nx));
      this.pointer.targetY = Math.max(-1, Math.min(1, ny));
    };
    this._onTouchMove = (e) => {
      if (!e.touches || !e.touches[0]) return;
      const t = e.touches[0];
      const nx = (t.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -((t.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      this.pointer.targetX = Math.max(-1, Math.min(1, nx));
      this.pointer.targetY = Math.max(-1, Math.min(1, ny));
    };

    window.addEventListener('resize', this._onResize, { passive: true });
    window.addEventListener('pointermove', this._onPointerMove, { passive: true });
    window.addEventListener('touchmove', this._onTouchMove, { passive: true });
  }

  setThemeAndAccents({ accentPrimary, accentSecondary, floorBaseColor }) {
    this.accentPrimary = accentPrimary || this.accentPrimary;
    this.accentSecondary = accentSecondary || this.accentSecondary;
    this.floorBaseColor = floorBaseColor || this.floorBaseColor;

    if (!this.webglSupported) return;

    this.beamMaterial.uniforms.uColor.value.set(this.accentPrimary);
    this.shockwaveMaterial.uniforms.uPrimary.value.set(this.accentPrimary);
    this.shockwaveMaterial.uniforms.uSecondary.value.set(this.accentSecondary);
    this.floorMaterial.uniforms.uPrimary.value.set(this.accentPrimary);
    this.floorMaterial.uniforms.uSecondary.value.set(this.accentSecondary);
    this.floorMaterial.uniforms.uFloorBase.value.set(this.floorBaseColor);
    this.particles.setAccentColors(this.accentPrimary, this.accentSecondary);

    for (const item of this.productMeshes) {
      item.material.uniforms.uAccentPrimary.value.set(this.accentPrimary);
      item.material.uniforms.uAccentSecondary.value.set(this.accentSecondary);
    }
    this.echoMeshes.forEach((echo, idx) => {
      echo.material.uniforms.uTint.value.set(idx % 2 === 0 ? this.accentPrimary : this.accentSecondary);
    });
  }

  _disposeProductRig() {
    for (const m of this.productMeshes) {
      this.explosionGroup.remove(m.mesh);
      m.geometry.dispose();
      m.material.dispose();
    }
    this.productMeshes = [];

    for (const e of this.echoMeshes) {
      this.explosionGroup.remove(e.mesh);
      e.geometry.dispose();
      e.material.dispose();
    }
    this.echoMeshes = [];

    for (const isl of this.islandMeshes) {
      this.explosionGroup.remove(isl.mesh);
      isl.geometry.dispose();
      isl.material.dispose();
    }
    this.islandMeshes = [];

    for (const t of this.textures) {
      t.dispose();
    }
    this.textures = [];
  }

  _makeCanvasTexture(canvas, { isColor = false } = {}) {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    this.textures.push(tex);
    return tex;
  }

  setProcessedProduct(processed) {
    this.processedAsset = processed;

    if (this.fallbackEl) {
      const img = this.fallbackEl.querySelector('img');
      if (img) img.src = processed.previewDataUrl;
    }

    if (!this.webglSupported) return;

    this._disposeProductRig();

    const colorTex = this._makeCanvasTexture(processed.colorCanvas, { isColor: true });
    const depthTex = this._makeCanvasTexture(processed.depthCanvas, { isColor: false });
    const maskTex = this._makeCanvasTexture(processed.maskCanvas, { isColor: false });

    const maxExtent = 2.65;
    let planeW = maxExtent;
    let planeH = maxExtent / Math.max(0.25, processed.aspectRatio);
    if (planeH > 2.2) {
      planeH = 2.2;
      planeW = planeH * processed.aspectRatio;
    }

    const segX = this.isMobile ? 48 : 88;
    const segY = Math.max(24, Math.round(segX / Math.max(0.4, processed.aspectRatio)));

    // 1. Primary coherent 2.5D depth-displaced hero product mesh
    const heroGeometry = new THREE.PlaneGeometry(planeW, planeH, segX, segY);
    const heroMaterial = createProductMaterial({
      colorTexture: colorTex,
      depthTexture: depthTex,
      maskTexture: maskTex,
      accentPrimary: this.accentPrimary,
      accentSecondary: this.accentSecondary
    });
    const heroMesh = new THREE.Mesh(heroGeometry, heroMaterial);
    this.explosionGroup.add(heroMesh);
    this.productMeshes.push({ mesh: heroMesh, geometry: heroGeometry, material: heroMaterial });

    // 2. If >= 2 separated transparent islands exist, build independent island planes for Scene 02
    if (processed.segmentationMode === 'isolated-islands' && processed.islands.length >= 2) {
      const dirs = [
        new THREE.Vector3(-1.1, 0.65, 0.75),
        new THREE.Vector3(1.15, 0.55, 0.55),
        new THREE.Vector3(-0.75, -0.75, 0.45),
        new THREE.Vector3(0.85, -0.6, 0.85),
        new THREE.Vector3(0.0, 0.95, 0.95),
        new THREE.Vector3(0.0, -0.9, 0.6)
      ];

      processed.islands.forEach((isl, idx) => {
        const islTex = this._makeCanvasTexture(isl.canvas, { isColor: true });
        const iw = planeW * isl.normWidth;
        const ih = planeH * isl.normHeight;
        const geo = new THREE.PlaneGeometry(iw, ih, 24, 24);
        const mat = createProductMaterial({
          colorTexture: islTex,
          depthTexture: depthTex,
          maskTexture: maskTex,
          accentPrimary: this.accentPrimary,
          accentSecondary: this.accentSecondary
        });
        const mesh = new THREE.Mesh(geo, mat);
        const basePos = new THREE.Vector3(isl.offsetX * planeW, isl.offsetY * planeH, 0.04 * idx);
        mesh.position.copy(basePos);
        mesh.visible = false;
        this.explosionGroup.add(mesh);
        this.islandMeshes.push({
          mesh,
          geometry: geo,
          material: mat,
          basePos,
          explodeVec: dirs[idx % dirs.length],
          rotVec: new THREE.Vector3(
            (idx % 2 === 0 ? 1 : -1) * 0.45,
            (idx % 3 === 0 ? -1 : 1) * 0.65,
            (idx % 2 === 0 ? -1 : 1) * 0.35
          )
        });
      });
    }

    // 3. Non-destructive 2.5D Optical Depth-Strata Echo layers (used in coherent mode & as kinetic trails)
    const echoConfigs = [
      { strataMin: 0.55, strataMax: 1.0, dir: new THREE.Vector3(-0.95, 0.55, 0.85), rot: new THREE.Vector3(0.18, -0.32, 0.14), tint: this.accentPrimary },
      { strataMin: 0.4, strataMax: 0.9, dir: new THREE.Vector3(0.95, 0.45, 0.65), rot: new THREE.Vector3(-0.16, 0.34, -0.16), tint: this.accentSecondary },
      { strataMin: 0.2, strataMax: 0.7, dir: new THREE.Vector3(-0.7, -0.6, -0.45), rot: new THREE.Vector3(0.22, 0.2, -0.12), tint: this.accentPrimary },
      { strataMin: 0.0, strataMax: 0.5, dir: new THREE.Vector3(0.75, -0.5, -0.65), rot: new THREE.Vector3(-0.2, -0.22, 0.14), tint: this.accentSecondary }
    ];

    echoConfigs.forEach((cfg) => {
      const geo = new THREE.PlaneGeometry(planeW, planeH, 28, 20);
      const mat = createEchoLayerMaterial({
        colorTexture: colorTex,
        depthTexture: depthTex,
        tintColor: cfg.tint
      });
      mat.uniforms.uStrataMin.value = cfg.strataMin;
      mat.uniforms.uStrataMax.value = cfg.strataMax;
      const mesh = new THREE.Mesh(geo, mat);
      this.explosionGroup.add(mesh);
      this.echoMeshes.push({
        mesh,
        geometry: geo,
        material: mat,
        dir: cfg.dir,
        rot: cfg.rot
      });
    });

    // Position floor neatly below product bottom
    this.floorMesh.position.y = -(planeH * 0.52);
  }

  _startLoop() {
    const tick = () => {
      if (this.disposed) return;
      this.rafId = requestAnimationFrame(tick);

      const elapsed = this.clock.getElapsedTime();
      // Smooth pointer interpolation
      this.pointer.x += (this.pointer.targetX - this.pointer.x) * 0.08;
      this.pointer.y += (this.pointer.targetY - this.pointer.y) * 0.08;

      const s = this.rigState;
      const motionMult = this.reducedMotion ? 0.25 : 1.0;

      if (!this.webglSupported) {
        this._updateFallbackDom(elapsed, motionMult);
        return;
      }

      // 1. Camera placement (supports direct dolly OR 2.5D spherical orbit)
      let cx = s.camX;
      let cy = s.camY;
      let cz = s.camZ;
      if (s.orbitRadius > 0.05) {
        cx += Math.sin(s.orbitYaw) * s.orbitRadius;
        cz = Math.cos(s.orbitYaw) * s.orbitRadius;
        cy += Math.sin(s.orbitPitch) * s.orbitRadius * 0.62;
      }

      // Pointer parallax & subtle camera shake
      const shakeX = s.shakeAmp > 0.001 ? Math.sin(elapsed * 48) * s.shakeAmp * motionMult : 0;
      const shakeY = s.shakeAmp > 0.001 ? Math.cos(elapsed * 53) * s.shakeAmp * 0.75 * motionMult : 0;

      this.camera.position.set(
        cx + this.pointer.x * 0.14 * motionMult + shakeX,
        cy + this.pointer.y * 0.1 * motionMult + shakeY,
        cz
      );
      if (Math.abs(this.camera.fov - s.camFov) > 0.05) {
        this.camera.fov = s.camFov;
        this.camera.updateProjectionMatrix();
      }
      this.camera.lookAt(s.camTargetX, s.camTargetY, s.camTargetZ);

      // 2. Product pivot transforms + organic micro-float
      const floatY = Math.sin(elapsed * 1.45) * 0.032 * motionMult;
      const floatRotY = Math.sin(elapsed * 0.85) * 0.03 * motionMult;

      this.productPivot.position.set(s.prodX, s.prodY + floatY, s.prodZ);
      this.productPivot.rotation.set(
        s.prodRotX - this.pointer.y * 0.08 * motionMult,
        s.prodRotY + floatRotY + this.pointer.x * 0.11 * motionMult,
        s.prodRotZ
      );
      const finalScale = s.prodScale * (this.responsiveScale || 1);
      this.productPivot.scale.setScalar(finalScale);

      // 3. Update hero product shader uniforms
      const useIslands = this.islandMeshes.length >= 2 && s.explodeAmount > 0.04;
      for (const item of this.productMeshes) {
        item.mesh.visible = !useIslands;
        const u = item.material.uniforms;
        u.uTime.value = elapsed;
        u.uDepthStrength.value = s.depthStrength;
        u.uStrataBurst.value = s.strataBurst;
        u.uImpactWave.value = s.impactWave;
        u.uShockDistort.value = s.shockDistort;
        u.uDarknessReveal.value = s.darknessReveal;
        u.uStudioExposure.value = s.studioExposure;
        u.uLightSweepPos.value = s.lightSweepPos;
        u.uLightSweepIntensity.value = s.lightSweepIntensity;
        u.uRimAngle.value = s.rimAngle + this.pointer.x * 0.35;
        u.uRimIntensity.value = s.rimIntensity;
        u.uLedPulse.value = s.ledPulse;
        u.uOpacity.value = s.prodOpacity;
      }

      // 4. Update independent island meshes (when multi-island PNG uploaded)
      if (this.islandMeshes.length >= 2) {
        this.islandMeshes.forEach((isl) => {
          isl.mesh.visible = useIslands;
          if (!useIslands) return;
          isl.mesh.position.set(
            isl.basePos.x + isl.explodeVec.x * s.explodeAmount,
            isl.basePos.y + isl.explodeVec.y * s.explodeAmount,
            isl.basePos.z + isl.explodeVec.z * s.explodeAmount
          );
          isl.mesh.rotation.set(
            isl.rotVec.x * s.explodeAmount,
            isl.rotVec.y * s.explodeAmount,
            isl.rotVec.z * s.explodeAmount
          );
          const u = isl.material.uniforms;
          u.uTime.value = elapsed;
          u.uDarknessReveal.value = s.darknessReveal;
          u.uStudioExposure.value = s.studioExposure;
          u.uRimAngle.value = s.rimAngle;
          u.uRimIntensity.value = s.rimIntensity * 1.25;
          u.uOpacity.value = s.prodOpacity;
        });
      }

      // 5. Update 2.5D kinetic echo strata layers
      this.echoMeshes.forEach((echo, idx) => {
        const amt = s.explodeAmount;
        echo.mesh.visible = amt > 0.005;
        if (!echo.mesh.visible) return;
        const spread = amt * (this.isMobile ? 0.8 : 1.0);
        echo.mesh.position.set(
          echo.dir.x * spread,
          echo.dir.y * spread,
          echo.dir.z * spread - 0.06 * (idx + 1)
        );
        echo.mesh.rotation.set(
          echo.rot.x * amt,
          echo.rot.y * amt,
          echo.rot.z * amt
        );
        echo.mesh.scale.setScalar(1 + amt * (0.08 + idx * 0.035));
        echo.material.uniforms.uOpacity.value = Math.sin(Math.min(1, amt) * Math.PI) * 0.62;
      });

      // 6. Scene 01 Beam, Scene 03 Floor, Scene 04 Shockwave
      this.beamMaterial.uniforms.uTime.value = elapsed;
      this.beamMaterial.uniforms.uProgress.value = s.beamProgress;
      this.beamMaterial.uniforms.uIntensity.value = s.beamIntensity;

      this.floorMaterial.uniforms.uTime.value = elapsed;
      this.floorMaterial.uniforms.uOpacity.value = s.floorOpacity;
      this.floorMaterial.uniforms.uRimAngle.value = s.rimAngle;
      this.floorMesh.position.x = s.prodX;

      this.shockwaveMaterial.uniforms.uTime.value = elapsed;
      this.shockwaveMaterial.uniforms.uProgress.value = s.shockProgress;
      this.shockwaveMaterial.uniforms.uIntensity.value = s.shockIntensity;
      this.shockwaveMesh.position.set(s.prodX, s.prodY, s.prodZ - 0.15);

      // 7. Particles & motion streaks
      this.particles.burstAmount = s.burstAmount;
      this.particles.radialShock = s.radialShock;
      this.particles.streakIntensity = s.streakIntensity;
      this.particles.ambientOpacity = s.ambientOpacity;
      this.particles.update(elapsed);

      this.renderer.render(this.scene, this.camera);
    };

    tick();
  }

  _updateFallbackDom(elapsed, motionMult) {
    if (!this.fallbackEl) return;
    const img = this.fallbackEl.querySelector('.fallback-product');
    if (!img) return;
    const s = this.rigState;
    const tx = s.prodX * 90;
    const ty = (s.prodY + Math.sin(elapsed * 1.4) * 0.03) * -90;
    const tz = s.prodZ * 80;
    const rx = (s.prodRotX * 57.3 - s.orbitPitch * 22) * motionMult;
    const ry = ((s.prodRotY + s.orbitYaw * 0.65) * 57.3) * motionMult;
    const rz = s.prodRotZ * 57.3 * motionMult;
    const sc = s.prodScale * (1 + s.explodeAmount * 0.18);
    img.style.opacity = String(Math.max(0.05, s.darknessReveal * s.prodOpacity));
    img.style.transform = `perspective(950px) translate3d(${tx}px, ${ty}px, ${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
  }

  dispose() {
    this.disposed = true;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('touchmove', this._onTouchMove);

    this._disposeProductRig();
    if (this.beamGeometry) this.beamGeometry.dispose();
    if (this.beamMaterial) this.beamMaterial.dispose();
    if (this.floorGeometry) this.floorGeometry.dispose();
    if (this.floorMaterial) this.floorMaterial.dispose();
    if (this.shockwaveGeometry) this.shockwaveGeometry.dispose();
    if (this.shockwaveMaterial) this.shockwaveMaterial.dispose();
    if (this.particles) this.particles.dispose();
    if (this.renderer) this.renderer.dispose();
  }
}
