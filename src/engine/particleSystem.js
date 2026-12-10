import * as THREE from 'three';

/**
 * GPU-friendly BufferGeometry particle and motion-streak system.
 * Supports ambient studio dust, Scene 02 explosion bursts + light streaks,
 * and Scene 04 radial shockwave sparks.
 */
export class HyperMotionParticles {
  constructor({ isMobile = false, primaryColor = '#00e5ff', secondaryColor = '#8b5cf6' } = {}) {
    this.isMobile = isMobile;
    this.count = isMobile ? 160 : 340;
    this.streakCount = isMobile ? 28 : 56;
    this.group = new THREE.Group();

    this.burstAmount = 0;
    this.radialShock = 0;
    this.streakIntensity = 0;
    this.ambientOpacity = 0.45;

    this._initParticles(primaryColor, secondaryColor);
    this._initLightStreaks(primaryColor, secondaryColor);
  }

  _initParticles(primaryColor, secondaryColor) {
    const count = this.count;
    const positions = new Float32Array(count * 3);
    const basePositions = new Float32Array(count * 3);
    const burstDirs = new Float32Array(count * 3);
    const seeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.6 + Math.random() * 4.2;
      const y = (Math.random() - 0.5) * 3.2;
      const z = (Math.random() - 0.5) * 3.5 - 0.4;

      const x = Math.cos(angle) * radius;
      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      basePositions[i3] = x;
      basePositions[i3 + 1] = y;
      basePositions[i3 + 2] = z;

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      burstDirs[i3] = Math.sin(phi) * Math.cos(theta);
      burstDirs[i3 + 1] = Math.sin(phi) * Math.sin(theta);
      burstDirs[i3 + 2] = Math.cos(phi) * 0.7;

      seeds[i] = Math.random();
    }

    this.particleGeometry = new THREE.BufferGeometry();
    this.particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.particleGeometry.setAttribute('aBasePos', new THREE.BufferAttribute(basePositions, 3));
    this.particleGeometry.setAttribute('aBurstDir', new THREE.BufferAttribute(burstDirs, 3));
    this.particleGeometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    this.particleMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uBurst: { value: 0 },
        uRadialShock: { value: 0 },
        uOpacity: { value: 0.55 },
        uPointScale: { value: this.isMobile ? 22.0 : 30.0 },
        uPrimary: { value: new THREE.Color(primaryColor) },
        uSecondary: { value: new THREE.Color(secondaryColor) }
      },
      vertexShader: /* glsl */ `
        attribute vec3 aBasePos;
        attribute vec3 aBurstDir;
        attribute float aSeed;

        uniform float uTime;
        uniform float uBurst;
        uniform float uRadialShock;
        uniform float uPointScale;

        varying float vMix;
        varying float vAlpha;

        void main() {
          vec3 pos = aBasePos;
          // Gentle ambient drift
          pos.y += sin(uTime * 0.7 + aSeed * 12.0) * 0.16;
          pos.x += cos(uTime * 0.5 + aSeed * 9.0) * 0.12;

          // Scene 02 particle explosion burst from center
          vec3 explosion = aBurstDir * (0.35 + aSeed * 3.4) * uBurst;
          pos = mix(pos, explosion, clamp(uBurst * 1.15, 0.0, 1.0));

          // Scene 04 radial shockwave push
          if (uRadialShock > 0.001) {
            vec3 radial = normalize(vec3(aBurstDir.x, aBurstDir.y, aBurstDir.z * 0.35) + 0.0001);
            pos = mix(pos, radial * (0.4 + uRadialShock * 4.5 * (0.5 + aSeed * 0.7)), clamp(uRadialShock * 1.3, 0.0, 1.0));
          }

          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPos;
          float sizeBoost = 1.0 + uBurst * 0.8 + uRadialShock * 1.1;
          gl_PointSize = (uPointScale * (0.5 + aSeed * 0.9) * sizeBoost) / max(0.8, -mvPos.z);

          vMix = aSeed;
          vAlpha = 0.4 + 0.6 * sin(uTime * 2.0 + aSeed * 15.0) * 0.5 + 0.5;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uPrimary;
        uniform vec3 uSecondary;
        uniform float uOpacity;
        varying float vMix;
        varying float vAlpha;

        void main() {
          vec2 c = gl_PointCoord - vec2(0.5);
          float d = length(c);
          if (d > 0.5) discard;
          float core = exp(-d * d * 18.0);
          vec3 col = mix(uPrimary, uSecondary, step(0.48, vMix));
          col = mix(col, vec3(1.0), core * 0.45);
          gl_FragColor = vec4(col, core * vAlpha * uOpacity);
        }
      `
    });

    this.points = new THREE.Points(this.particleGeometry, this.particleMaterial);
    this.group.add(this.points);
  }

  _initLightStreaks(primaryColor, secondaryColor) {
    const count = this.streakCount;
    const positions = new Float32Array(count * 2 * 3);
    const dirs = [];

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
      const z = (Math.random() - 0.5) * 1.4;
      const r0 = 0.2 + Math.random() * 0.4;
      const len = 0.5 + Math.random() * 1.3;
      const dx = Math.cos(angle);
      const dy = Math.sin(angle);
      dirs.push({ dx, dy, z, r0, len, speed: 0.6 + Math.random() * 0.9 });

      const i6 = i * 6;
      positions[i6] = dx * r0;
      positions[i6 + 1] = dy * r0;
      positions[i6 + 2] = z;
      positions[i6 + 3] = dx * (r0 + len);
      positions[i6 + 4] = dy * (r0 + len);
      positions[i6 + 5] = z;
    }

    this.streakDirs = dirs;
    this.streakGeometry = new THREE.BufferGeometry();
    this.streakGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    this.streakMaterial = new THREE.LineBasicMaterial({
      color: new THREE.Color(primaryColor),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.streakSecondaryColor = new THREE.Color(secondaryColor);
    this.streaks = new THREE.LineSegments(this.streakGeometry, this.streakMaterial);
    this.group.add(this.streaks);
  }

  setAccentColors(primary, secondary) {
    this.particleMaterial.uniforms.uPrimary.value.set(primary);
    this.particleMaterial.uniforms.uSecondary.value.set(secondary);
    this.streakMaterial.color.set(primary);
    this.streakSecondaryColor.set(secondary);
  }

  update(time) {
    this.particleMaterial.uniforms.uTime.value = time;
    this.particleMaterial.uniforms.uBurst.value = this.burstAmount;
    this.particleMaterial.uniforms.uRadialShock.value = this.radialShock;
    this.particleMaterial.uniforms.uOpacity.value = this.ambientOpacity;

    this.streakMaterial.opacity = this.streakIntensity;
    if (this.streakIntensity > 0.01) {
      const attr = this.streakGeometry.getAttribute('position');
      const arr = attr.array;
      const progress = Math.max(this.burstAmount, this.radialShock);
      for (let i = 0; i < this.streakCount; i++) {
        const d = this.streakDirs[i];
        const travel = d.r0 + progress * 2.8 * d.speed;
        const tail = Math.max(0.05, travel - d.len * (0.4 + progress * 0.9));
        const i6 = i * 6;
        arr[i6] = d.dx * tail;
        arr[i6 + 1] = d.dy * tail;
        arr[i6 + 2] = d.z;
        arr[i6 + 3] = d.dx * travel;
        arr[i6 + 4] = d.dy * travel;
        arr[i6 + 5] = d.z;
      }
      attr.needsUpdate = true;
    }
  }

  dispose() {
    this.particleGeometry.dispose();
    this.particleMaterial.dispose();
    this.streakGeometry.dispose();
    this.streakMaterial.dispose();
  }
}
