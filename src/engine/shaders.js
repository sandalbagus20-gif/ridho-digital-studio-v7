import * as THREE from 'three';

export function createProductMaterial({
  colorTexture,
  depthTexture,
  maskTexture,
  accentPrimary = '#00e5ff',
  accentSecondary = '#8b5cf6'
}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: true,
    side: THREE.DoubleSide,
    uniforms: {
      uColorMap: { value: colorTexture },
      uDepthMap: { value: depthTexture },
      uMaskMap: { value: maskTexture },
      uTime: { value: 0 },
      uDepthStrength: { value: 0.32 },
      uStrataBurst: { value: 0 },
      uImpactWave: { value: 0 },
      uShockDistort: { value: 0 },
      uStudioExposure: { value: 1.0 },
      uDarknessReveal: { value: 1.0 },
      uLightSweepPos: { value: -1.5 },
      uLightSweepIntensity: { value: 0.0 },
      uRimAngle: { value: 0.4 },
      uRimIntensity: { value: 0.45 },
      uLedPulse: { value: 0.35 },
      uOpacity: { value: 1.0 },
      uAccentPrimary: { value: new THREE.Color(accentPrimary) },
      uAccentSecondary: { value: new THREE.Color(accentSecondary) }
    },
    vertexShader: /* glsl */ `
      uniform sampler2D uDepthMap;
      uniform sampler2D uMaskMap;
      uniform float uTime;
      uniform float uDepthStrength;
      uniform float uStrataBurst;
      uniform float uImpactWave;

      varying vec2 vUv;
      varying float vDepth;
      varying vec3 vWorldPos;

      void main() {
        vUv = uv;
        float depth = texture2D(uDepthMap, uv).r;
        float strata = texture2D(uMaskMap, uv).b;
        vDepth = depth;

        vec3 pos = position;

        // 2.5D bas-relief extrusion proportional to interior distance
        float zRelief = depth * uDepthStrength;

        // Scene 02 non-destructive depth-strata surge
        float burstWave = sin(uv.y * 6.2831 + uTime * 3.0) * 0.045 * uStrataBurst;
        float strataPush = (depth * 0.7 + strata * 0.3) * uStrataBurst * 0.85;
        pos.z += zRelief + strataPush + burstWave * depth;

        // Scene 04 radial shockwave ripple across mesh surface
        if (uImpactWave > 0.001) {
          float dist = length(uv - vec2(0.5));
          float ring = exp(-pow((dist - uImpactWave * 0.75) * 9.0, 2.0));
          pos.z += ring * 0.24 * (0.3 + depth * 0.7);
          pos.xy += normalize(uv - vec2(0.5) + 0.0001) * ring * 0.035;
        }

        vec4 worldPos = modelMatrix * vec4(pos, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uColorMap;
      uniform sampler2D uMaskMap;
      uniform float uTime;
      uniform float uShockDistort;
      uniform float uStudioExposure;
      uniform float uDarknessReveal;
      uniform float uLightSweepPos;
      uniform float uLightSweepIntensity;
      uniform float uRimAngle;
      uniform float uRimIntensity;
      uniform float uLedPulse;
      uniform float uOpacity;
      uniform vec3 uAccentPrimary;
      uniform vec3 uAccentSecondary;

      varying vec2 vUv;
      varying float vDepth;
      varying vec3 vWorldPos;

      void main() {
        vec2 uv = vUv;

        // Procedural radial energy distortion during Scene 04 Impact
        if (uShockDistort > 0.001) {
          vec2 centered = uv - vec2(0.5);
          float r = length(centered);
          vec2 dir = centered / max(r, 0.0001);
          float ripple = sin(r * 34.0 - uTime * 18.0) * exp(-r * 2.5);
          uv += dir * ripple * 0.018 * uShockDistort;
        }

        vec4 texel = texture2D(uColorMap, clamp(uv, 0.0, 1.0));
        if (texel.a < 0.025) discard;

        // Chromatic fringe only during heavy energy impact
        vec3 baseColor = texel.rgb;
        if (uShockDistort > 0.01) {
          vec2 dir = normalize(vUv - vec2(0.5) + 0.0001);
          float shift = 0.006 * uShockDistort;
          float rCh = texture2D(uColorMap, clamp(uv + dir * shift, 0.0, 1.0)).r;
          float bCh = texture2D(uColorMap, clamp(uv - dir * shift, 0.0, 1.0)).b;
          baseColor.r = mix(baseColor.r, rCh, 0.65);
          baseColor.b = mix(baseColor.b, bCh, 0.65);
        }

        vec3 mask = texture2D(uMaskMap, vUv).rgb;
        float edgeRim = mask.r;
        float ledMask = mask.g;

        // Studio darkness & reveal lighting
        float revealFactor = clamp(uDarknessReveal, 0.0, 1.0);
        vec3 litColor = baseColor * mix(0.03, uStudioExposure, revealFactor);

        // Directional rim light around actual silhouette contours
        vec2 centeredUv = vUv - vec2(0.5);
        vec2 rimDir = vec2(cos(uRimAngle), sin(uRimAngle));
        float directional = clamp(dot(normalize(centeredUv + 0.0001), rimDir) * 0.5 + 0.5, 0.0, 1.0);
        float rimGlow = edgeRim * pow(directional, 1.4) * uRimIntensity;
        vec3 rimTint = mix(uAccentPrimary, uAccentSecondary, clamp(1.0 - vUv.x * 0.7, 0.0, 1.0));
        litColor += rimTint * rimGlow * 0.95;

        // Opposite subtle secondary rim
        float oppDirectional = clamp(dot(normalize(centeredUv + 0.0001), -rimDir) * 0.5 + 0.5, 0.0, 1.0);
        litColor += uAccentSecondary * edgeRim * pow(oppDirectional, 2.0) * (uRimIntensity * 0.45);

        // Cinematic laser light sweep traveling across product (Scene 01 / Hero)
        if (uLightSweepIntensity > 0.001) {
          float sweepCoord = vUv.x * 0.85 + vUv.y * 0.35;
          float beam = exp(-pow((sweepCoord - uLightSweepPos) * 8.5, 2.0));
          float contourBoost = 0.35 + edgeRim * 0.85 + vDepth * 0.35;
          litColor += uAccentPrimary * beam * uLightSweepIntensity * contourBoost * 1.4;
          litColor += vec3(1.0) * pow(beam, 3.0) * uLightSweepIntensity * 0.35;
        }

        // Emissive LED indicator breathing
        float pulse = 0.7 + 0.3 * sin(uTime * 3.2);
        litColor += uAccentPrimary * ledMask * uLedPulse * pulse * 0.75;

        // Energy impact flash rim
        if (uShockDistort > 0.001) {
          litColor += mix(uAccentPrimary, uAccentSecondary, 0.45) * edgeRim * uShockDistort * 1.2;
        }

        // Smooth edge alpha preservation
        float outAlpha = smoothstep(0.025, 0.14, texel.a) * uOpacity;
        gl_FragColor = vec4(litColor, outAlpha);
      }
    `
  });
}

export function createEchoLayerMaterial({
  colorTexture,
  depthTexture,
  tintColor = '#00e5ff'
}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uColorMap: { value: colorTexture },
      uDepthMap: { value: depthTexture },
      uTint: { value: new THREE.Color(tintColor) },
      uOpacity: { value: 0.0 },
      uStrataMin: { value: 0.0 },
      uStrataMax: { value: 1.0 }
    },
    vertexShader: /* glsl */ `
      uniform sampler2D uDepthMap;
      varying vec2 vUv;
      varying float vDepth;
      void main() {
        vUv = uv;
        vDepth = texture2D(uDepthMap, uv).r;
        vec3 pos = position;
        pos.z += vDepth * 0.22;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uColorMap;
      uniform vec3 uTint;
      uniform float uOpacity;
      uniform float uStrataMin;
      uniform float uStrataMax;
      varying vec2 vUv;
      varying float vDepth;

      void main() {
        if (uOpacity <= 0.002) discard;
        vec4 texel = texture2D(uColorMap, vUv);
        if (texel.a < 0.05) discard;
        float band = smoothstep(uStrataMin - 0.12, uStrataMin + 0.08, vDepth) *
                     (1.0 - smoothstep(uStrataMax - 0.08, uStrataMax + 0.14, vDepth));
        float luma = dot(texel.rgb, vec3(0.299, 0.587, 0.114));
        vec3 col = mix(texel.rgb, uTint, 0.68) * (0.45 + luma * 0.9);
        float alpha = texel.a * (0.35 + band * 0.65) * uOpacity;
        gl_FragColor = vec4(col, alpha);
      }
    `
  });
}

export function createLightBeamMaterial(accentColor = '#00e5ff') {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(accentColor) },
      uProgress: { value: 0 },
      uIntensity: { value: 0 },
      uTime: { value: 0 }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uProgress;
      uniform float uIntensity;
      uniform float uTime;
      varying vec2 vUv;

      void main() {
        if (uIntensity <= 0.002) discard;
        float xDist = abs(vUv.x - 0.5) * 2.0;
        float widthMask = 1.0 - smoothstep(uProgress * 0.95 - 0.15, uProgress + 0.05, xDist);
        float yCore = exp(-abs(vUv.y - 0.5) * 38.0);
        float yHalo = exp(-abs(vUv.y - 0.5) * 9.0);
        float shimmer = 0.85 + 0.15 * sin(vUv.x * 28.0 - uTime * 8.0);
        vec3 col = mix(uColor, vec3(1.0), yCore * 0.85);
        float alpha = (yCore * 1.1 + yHalo * 0.45) * widthMask * shimmer * uIntensity;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `
  });
}

export function createShockwaveMaterial(primary = '#00e5ff', secondary = '#8b5cf6') {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uPrimary: { value: new THREE.Color(primary) },
      uSecondary: { value: new THREE.Color(secondary) },
      uProgress: { value: 0 },
      uIntensity: { value: 0 },
      uTime: { value: 0 }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uPrimary;
      uniform vec3 uSecondary;
      uniform float uProgress;
      uniform float uIntensity;
      uniform float uTime;
      varying vec2 vUv;

      void main() {
        if (uIntensity <= 0.002) discard;
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float angle = atan(p.y, p.x);

        float radius1 = mix(0.05, 0.96, uProgress);
        float radius2 = mix(0.02, 0.78, max(0.0, uProgress - 0.12));

        float ring1 = exp(-pow((r - radius1) * 26.0, 2.0));
        float ring2 = exp(-pow((r - radius2) * 18.0, 2.0));

        float plasma = 0.72 + 0.28 * sin(angle * 10.0 + uTime * 6.0) * cos(r * 24.0 - uTime * 10.0);
        float fadeOut = 1.0 - smoothstep(0.68, 1.0, uProgress);
        float edgeMask = 1.0 - smoothstep(0.92, 1.0, r);

        vec3 col = uPrimary * ring1 * 1.45 + uSecondary * ring2 * 1.15;
        col += vec3(1.0) * pow(ring1, 3.0) * 0.55;

        float alpha = (ring1 + ring2 * 0.75) * plasma * fadeOut * edgeMask * uIntensity;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `
  });
}

export function createStudioFloorMaterial(primary = '#00e5ff', secondary = '#8b5cf6', floorBase = '#05070c') {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uPrimary: { value: new THREE.Color(primary) },
      uSecondary: { value: new THREE.Color(secondary) },
      uFloorBase: { value: new THREE.Color(floorBase) },
      uOpacity: { value: 0.0 },
      uShadowStrength: { value: 0.75 },
      uRimAngle: { value: 0.0 },
      uTime: { value: 0 }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uPrimary;
      uniform vec3 uSecondary;
      uniform vec3 uFloorBase;
      uniform float uOpacity;
      uniform float uShadowStrength;
      uniform float uRimAngle;
      uniform float uTime;
      varying vec2 vUv;

      void main() {
        if (uOpacity <= 0.002) discard;
        vec2 p = (vUv - 0.5) * 2.0;
        float dist = length(p);

        // Contact shadow beneath floating product
        float contactShadow = exp(-dot(p * vec2(1.4, 2.2), p * vec2(1.4, 2.2)) * 4.5);

        // Subtle reflective concentric rings & moving rim bounce
        float ring = smoothstep(0.012, 0.0, abs(fract(dist * 4.5 - 0.1) - 0.5)) * (1.0 - smoothstep(0.25, 0.9, dist));
        vec2 lightDir = vec2(cos(uRimAngle), sin(uRimAngle));
        float bounce = clamp(dot(normalize(p + 0.001), lightDir) * 0.5 + 0.5, 0.0, 1.0);

        vec3 reflection = mix(uPrimary, uSecondary, bounce) * (0.28 + ring * 0.35) * (1.0 - smoothstep(0.15, 0.85, dist));
        vec3 col = mix(uFloorBase + reflection, vec3(0.0), contactShadow * uShadowStrength);

        float alpha = (1.0 - smoothstep(0.38, 0.96, dist)) * uOpacity;
        gl_FragColor = vec4(col, alpha);
      }
    `
  });
}
