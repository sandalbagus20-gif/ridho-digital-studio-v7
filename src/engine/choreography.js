import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const SCENE_META = [
  { id: 'scene-reveal', num: '01', label: 'Macro Reveal' },
  { id: 'scene-explosion', num: '02', label: 'HyperMotion Explosion' },
  { id: 'scene-orbit', num: '03', label: 'Dynamic Orbit' },
  { id: 'scene-impact', num: '04', label: 'Energy Impact' },
  { id: 'scene-hero-final', num: '05', label: 'Final Hero' }
];

export class HyperMotionChoreographer {
  constructor({ sceneManager, onSceneChange, onReelStateChange }) {
    this.sceneManager = sceneManager;
    this.onSceneChange = onSceneChange || (() => {});
    this.onReelStateChange = onReelStateChange || (() => {});
    this.activeSceneIndex = 0;
    this.scrollTriggers = [];
    this.reelTimeline = null;
    this.introTimeline = null;
  }

  _isCompactViewport() {
    return window.matchMedia('(max-width: 960px)').matches;
  }

  init() {
    this.destroy();
    this.playOpeningHero();
    this._setupScrollChoreography();
  }

  playOpeningHero() {
    const s = this.sceneManager.rigState;
    if (this.introTimeline) this.introTimeline.kill();

    const compact = this._isCompactViewport();
    const restX = compact ? 0 : 0.94;
    const restY = compact ? 0.52 : 0.02;

    // Immediate opening hypermotion entrance on page load
    gsap.set(s, {
      camX: 0,
      camY: 0,
      camZ: 6.2,
      camFov: 44,
      orbitRadius: 0,
      orbitYaw: 0,
      orbitPitch: 0,
      prodX: restX,
      prodY: restY - 0.15,
      prodZ: -1.8,
      prodRotX: 0.14,
      prodRotY: -0.32,
      prodRotZ: -0.05,
      prodScale: 0.68,
      darknessReveal: 0.06,
      studioExposure: 1.08,
      beamProgress: 0,
      beamIntensity: 0,
      lightSweepPos: -0.5,
      lightSweepIntensity: 0,
      rimIntensity: 0.85,
      floorOpacity: 0,
      explodeAmount: 0,
      strataBurst: 0,
      shockProgress: 0,
      shockIntensity: 0,
      shockDistort: 0,
      impactWave: 0,
      burstAmount: 0,
      radialShock: 0,
      streakIntensity: 0,
      shakeAmp: 0
    });

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to(s, { beamProgress: 1, beamIntensity: 1.15, duration: 0.45, ease: 'power4.out' })
      .to(
        s,
        {
          darknessReveal: 1,
          prodZ: 0.25,
          prodY: restY,
          prodRotX: 0.03,
          prodRotY: -0.06,
          prodRotZ: 0,
          prodScale: compact ? 0.74 : 0.98,
          camZ: 4.45,
          camFov: 39,
          duration: 1.05,
          ease: 'expo.out'
        },
        '-=0.18'
      )
      .to(s, { beamIntensity: 0, duration: 0.45 }, '<+0.15')
      .to(
        s,
        {
          lightSweepPos: 1.45,
          lightSweepIntensity: 1.25,
          duration: 0.85,
          ease: 'power2.inOut'
        },
        '<+0.15'
      )
      .to(s, { lightSweepIntensity: 0, prodZ: 0, prodScale: compact ? 0.72 : 0.96, duration: 0.5 });

    this.introTimeline = tl;
  }

  _setupScrollChoreography() {
    const s = this.sceneManager.rigState;
    const compact = this._isCompactViewport();

    // Helper for clean scroll-scrubbed timelines
    const makeScrubScene = (triggerSelector, sceneIdx, buildFn) => {
      const el = document.querySelector(triggerSelector);
      if (!el) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 72%',
          end: 'bottom 28%',
          scrub: 0.9,
          onEnter: () => this._setScene(sceneIdx),
          onEnterBack: () => this._setScene(sceneIdx)
        }
      });

      buildFn(tl, el);
      if (tl.scrollTrigger) this.scrollTriggers.push(tl.scrollTrigger);
    };

    // HERO RETURN when scrolling back to top
    const heroEl = document.querySelector('#hero');
    if (heroEl) {
      const st = ScrollTrigger.create({
        trigger: heroEl,
        start: 'top 60%',
        end: 'bottom 40%',
        onEnterBack: () => {
          this._setScene(0);
          gsap.to(s, {
            camX: 0,
            camY: 0,
            camZ: 4.45,
            camFov: 39,
            orbitRadius: 0,
            prodX: compact ? 0 : 0.94,
            prodY: compact ? 0.52 : 0.02,
            prodZ: 0,
            prodRotX: 0.03,
            prodRotY: -0.06,
            prodRotZ: 0,
            prodScale: compact ? 0.72 : 0.96,
            darknessReveal: 1,
            explodeAmount: 0,
            strataBurst: 0,
            floorOpacity: 0,
            shockIntensity: 0,
            shockDistort: 0,
            burstAmount: 0,
            radialShock: 0,
            streakIntensity: 0,
            duration: 0.7,
            ease: 'power3.out'
          });
        }
      });
      this.scrollTriggers.push(st);
    }

    // SCENE 01 — MACRO REVEAL
    makeScrubScene('#scene-reveal', 0, (tl) => {
      const targetX = compact ? 0 : 0.24;
      tl.to(s, {
        darknessReveal: 0.05,
        ambientOpacity: 0.12,
        floorOpacity: 0,
        explodeAmount: 0,
        strataBurst: 0,
        orbitRadius: 0,
        camZ: 6.4,
        camFov: 45,
        prodX: targetX,
        prodY: 0,
        prodZ: -2.1,
        prodRotX: 0.18,
        prodRotY: -0.36,
        prodScale: 0.72,
        beamProgress: 0,
        beamIntensity: 0,
        lightSweepPos: -0.65,
        lightSweepIntensity: 0,
        duration: 0.18
      })
        .to(s, {
          beamProgress: 1,
          beamIntensity: 1.35,
          duration: 0.22,
          ease: 'power4.out'
        })
        .to(s, {
          darknessReveal: 1.0,
          beamIntensity: 0,
          camZ: 3.45,
          camFov: 33,
          prodZ: 0.42,
          prodRotX: 0.02,
          prodRotY: 0.08,
          prodScale: compact ? 1.02 : 1.14,
          lightSweepPos: 1.45,
          lightSweepIntensity: 1.45,
          rimIntensity: 1.1,
          duration: 0.42,
          ease: 'expo.out'
        })
        .to(s, {
          shakeAmp: 0.11,
          prodZ: 0.28,
          duration: 0.08
        })
        .to(s, {
          shakeAmp: 0,
          lightSweepIntensity: 0,
          duration: 0.14
        });
    });

    // SCENE 02 — HYPERMOTION EXPLOSION (Speed ramping + slow-mo apex + reassembly)
    makeScrubScene('#scene-explosion', 1, (tl) => {
      tl.to(s, {
        orbitRadius: 0,
        darknessReveal: 1,
        floorOpacity: 0,
        camZ: 4.2,
        camFov: 41,
        prodX: 0,
        prodY: 0,
        prodZ: 0.75,
        prodScale: compact ? 1.04 : 1.18,
        prodRotY: -0.22,
        prodRotX: -0.1,
        explodeAmount: 1.0,
        strataBurst: 1.0,
        burstAmount: 1.0,
        streakIntensity: 0.85,
        rimIntensity: 1.2,
        duration: 0.35,
        ease: 'power4.out'
      })
        // Slow-motion suspension apex
        .to(s, {
          prodRotY: 0.18,
          prodRotX: 0.08,
          prodZ: 0.95,
          camZ: 3.85,
          explodeAmount: 1.15,
          strataBurst: 1.1,
          duration: 0.35,
          ease: 'none'
        })
        // Crisp snap-back reassembly
        .to(s, {
          explodeAmount: 0,
          strataBurst: 0,
          burstAmount: 0,
          streakIntensity: 0,
          prodZ: 0,
          prodRotX: 0,
          prodRotY: 0,
          prodScale: compact ? 0.92 : 1.0,
          camZ: 4.4,
          duration: 0.3,
          ease: 'expo.inOut'
        });
    });

    // SCENE 03 — DYNAMIC ORBIT (True 2.5D perspective orbit + moving rim lights + reflective floor)
    makeScrubScene('#scene-orbit', 2, (tl) => {
      tl.to(s, {
        explodeAmount: 0,
        strataBurst: 0,
        burstAmount: 0,
        streakIntensity: 0,
        prodX: 0,
        prodY: 0.08,
        prodZ: 0,
        prodRotX: 0.04,
        prodRotY: -0.15,
        prodScale: compact ? 0.9 : 1.0,
        floorOpacity: 0.95,
        orbitRadius: compact ? 4.6 : 4.2,
        orbitYaw: -0.58,
        orbitPitch: 0.14,
        camFov: 38,
        rimAngle: -1.4,
        rimIntensity: 1.25,
        duration: 0.25
      })
        .to(s, {
          orbitYaw: 0.0,
          orbitPitch: 0.28,
          orbitRadius: compact ? 3.85 : 3.45,
          camFov: 34,
          prodRotY: 0.08,
          prodY: 0.16,
          rimAngle: 0.8,
          duration: 0.35,
          ease: 'power2.inOut'
        })
        .to(s, {
          orbitYaw: 0.58,
          orbitPitch: 0.1,
          orbitRadius: compact ? 4.4 : 4.1,
          camFov: 40,
          prodRotY: 0.22,
          prodRotX: -0.05,
          prodY: 0.04,
          rimAngle: 2.9,
          duration: 0.4,
          ease: 'power2.out'
        });
    });

    // SCENE 04 — ENERGY IMPACT (Rapid entry + shockwave + radial particles + distortion + camera shake)
    makeScrubScene('#scene-impact', 3, (tl) => {
      tl.to(s, {
        orbitRadius: 0,
        floorOpacity: 0,
        camX: 0,
        camY: 0,
        camZ: 4.5,
        camFov: 44,
        prodX: 0,
        prodY: 0,
        prodZ: -3.1,
        prodScale: 0.65,
        prodRotY: -0.25,
        shockProgress: 0,
        shockIntensity: 0,
        shockDistort: 0,
        impactWave: 0,
        radialShock: 0,
        streakIntensity: 0,
        duration: 0.2
      })
        // Rapid impact slam
        .to(s, {
          prodZ: 0.55,
          prodScale: compact ? 1.04 : 1.18,
          prodRotY: 0.04,
          camZ: 3.7,
          camFov: 36,
          shockProgress: 0.38,
          shockIntensity: 1.55,
          shockDistort: 1.0,
          impactWave: 0.55,
          radialShock: 0.7,
          streakIntensity: 0.95,
          shakeAmp: 0.22,
          duration: 0.28,
          ease: 'expo.in'
        })
        // Shockwave expansion & camera recoil settle
        .to(s, {
          shockProgress: 1.0,
          shockIntensity: 0,
          shockDistort: 0,
          impactWave: 1.15,
          radialShock: 1.0,
          streakIntensity: 0,
          shakeAmp: 0.04,
          prodZ: 0.08,
          prodScale: compact ? 0.92 : 1.02,
          camZ: 4.35,
          camFov: 40,
          duration: 0.38,
          ease: 'power3.out'
        })
        .to(s, {
          shakeAmp: 0,
          radialShock: 0,
          impactWave: 0,
          duration: 0.14
        });
    });

    // SCENE 05 — FINAL HERO SETTLEMENT (#benefits -> #purchase)
    const benefitsEl = document.querySelector('#benefits');
    const purchaseEl = document.querySelector('#purchase');
    if (benefitsEl && purchaseEl) {
      const st = ScrollTrigger.create({
        trigger: benefitsEl,
        endTrigger: purchaseEl,
        start: 'top 65%',
        end: 'bottom bottom',
        onEnter: () => this._enterFinalHero(false),
        onEnterBack: () => this._enterFinalHero(false)
      });
      this.scrollTriggers.push(st);

      const finalPurchaseTrigger = ScrollTrigger.create({
        trigger: purchaseEl,
        start: 'top 72%',
        end: 'bottom bottom',
        onEnter: () => this._enterFinalHero(true),
        onLeaveBack: () => this._enterFinalHero(false)
      });
      this.scrollTriggers.push(finalPurchaseTrigger);
    }
  }

  _enterFinalHero(isPurchaseFocus) {
    this._setScene(4);
    const s = this.sceneManager.rigState;
    const compact = this._isCompactViewport();

    gsap.to(s, {
      orbitRadius: 0,
      orbitYaw: 0,
      orbitPitch: 0,
      floorOpacity: isPurchaseFocus ? 0.45 : 0.0,
      explodeAmount: 0,
      strataBurst: 0,
      burstAmount: 0,
      radialShock: 0,
      streakIntensity: 0,
      shockIntensity: 0,
      shockDistort: 0,
      impactWave: 0,
      shakeAmp: 0,
      darknessReveal: 1,
      studioExposure: 1.08,
      rimIntensity: 0.72,
      rimAngle: 0.65,
      camX: 0,
      camY: 0,
      camZ: isPurchaseFocus ? 4.25 : 4.65,
      camFov: 39,
      prodX: isPurchaseFocus ? (compact ? 0 : -0.72) : compact ? 0 : 0.88,
      prodY: isPurchaseFocus ? (compact ? 0.18 : 0.02) : compact ? 0.16 : 0.0,
      prodZ: isPurchaseFocus ? 0.15 : -0.15,
      prodRotX: 0.02,
      prodRotY: isPurchaseFocus ? 0.08 : -0.09,
      prodRotZ: 0,
      prodScale: isPurchaseFocus ? (compact ? 0.92 : 1.04) : compact ? 0.74 : 0.86,
      duration: 0.9,
      ease: 'power3.out'
    });
  }

  _setScene(index) {
    if (this.activeSceneIndex !== index) {
      this.activeSceneIndex = index;
      this.onSceneChange(index, SCENE_META[index]);
    }
  }

  jumpToScene(index) {
    const meta = SCENE_META[index];
    if (!meta) return;
    const targetId = index === 4 ? '#purchase' : `#${meta.id}`;
    const el = document.querySelector(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  /**
   * Plays a continuous 5-scene commercial reel automatically so clients
   * can watch the complete 5-scene hypermotion choreography on command.
   */
  playCommercialReel() {
    if (this.reelTimeline) {
      this.reelTimeline.kill();
      this.reelTimeline = null;
      this.onReelStateChange(false);
      return;
    }

    const s = this.sceneManager.rigState;
    const compact = this._isCompactViewport();
    this.onReelStateChange(true);

    const tl = gsap.timeline({
      onComplete: () => {
        this.reelTimeline = null;
        this.onReelStateChange(false);
      }
    });

    // Scene 01: Macro Reveal
    tl.call(() => this._setScene(0))
      .set(s, {
        orbitRadius: 0,
        floorOpacity: 0,
        explodeAmount: 0,
        strataBurst: 0,
        shockIntensity: 0,
        shockDistort: 0,
        darknessReveal: 0.03,
        ambientOpacity: 0.08,
        camX: 0,
        camY: 0,
        camZ: 6.5,
        camFov: 45,
        prodX: 0,
        prodY: 0,
        prodZ: -2.2,
        prodRotX: 0.18,
        prodRotY: -0.35,
        prodScale: 0.7,
        beamProgress: 0,
        beamIntensity: 0,
        lightSweepPos: -0.6,
        lightSweepIntensity: 0
      })
      .to(s, { beamProgress: 1, beamIntensity: 1.35, duration: 0.65, ease: 'power4.out' })
      .to(s, {
        darknessReveal: 1,
        ambientOpacity: 0.45,
        beamIntensity: 0,
        camZ: 3.45,
        camFov: 33,
        prodZ: 0.4,
        prodRotX: 0.02,
        prodRotY: 0.06,
        prodScale: compact ? 1.0 : 1.14,
        lightSweepPos: 1.45,
        lightSweepIntensity: 1.5,
        duration: 1.35,
        ease: 'expo.out'
      })
      .to(s, { shakeAmp: 0.12, prodZ: 0.25, duration: 0.12 })
      .to(s, { shakeAmp: 0, lightSweepIntensity: 0, duration: 0.35 })

      // Scene 02: HyperMotion Explosion
      .call(() => this._setScene(1))
      .to(s, {
        prodZ: 0.85,
        prodScale: compact ? 1.04 : 1.18,
        prodRotY: -0.2,
        prodRotX: -0.1,
        explodeAmount: 1.1,
        strataBurst: 1.05,
        burstAmount: 1.0,
        streakIntensity: 0.9,
        camZ: 4.1,
        duration: 0.9,
        ease: 'power4.out'
      })
      .to(s, {
        prodRotY: 0.2,
        prodRotX: 0.08,
        explodeAmount: 1.2,
        duration: 1.1,
        ease: 'none'
      })
      .to(s, {
        explodeAmount: 0,
        strataBurst: 0,
        burstAmount: 0,
        streakIntensity: 0,
        prodZ: 0,
        prodRotX: 0,
        prodRotY: 0,
        prodScale: compact ? 0.92 : 1.0,
        duration: 0.85,
        ease: 'expo.inOut'
      })

      // Scene 03: Dynamic Orbit
      .call(() => this._setScene(2))
      .to(s, {
        floorOpacity: 0.95,
        orbitRadius: compact ? 4.5 : 4.0,
        orbitYaw: -0.6,
        orbitPitch: 0.14,
        camFov: 38,
        rimAngle: -1.4,
        rimIntensity: 1.25,
        duration: 0.7,
        ease: 'power2.out'
      })
      .to(s, {
        orbitYaw: 0.6,
        orbitPitch: 0.24,
        orbitRadius: compact ? 3.9 : 3.5,
        camFov: 34,
        rimAngle: 2.8,
        prodRotY: 0.18,
        duration: 2.1,
        ease: 'power1.inOut'
      })

      // Scene 04: Energy Impact
      .call(() => this._setScene(3))
      .to(s, {
        orbitRadius: 0,
        floorOpacity: 0,
        camZ: 4.5,
        camFov: 44,
        prodZ: -3.0,
        prodScale: 0.65,
        prodRotY: -0.22,
        duration: 0.45,
        ease: 'power2.in'
      })
      .to(s, {
        prodZ: 0.55,
        prodScale: compact ? 1.05 : 1.18,
        prodRotY: 0.04,
        camZ: 3.7,
        camFov: 36,
        shockProgress: 0.4,
        shockIntensity: 1.55,
        shockDistort: 1.0,
        impactWave: 0.6,
        radialShock: 0.75,
        streakIntensity: 0.95,
        shakeAmp: 0.22,
        duration: 0.5,
        ease: 'expo.in'
      })
      .to(s, {
        shockProgress: 1,
        shockIntensity: 0,
        shockDistort: 0,
        impactWave: 1.15,
        radialShock: 1,
        streakIntensity: 0,
        shakeAmp: 0,
        duration: 0.95,
        ease: 'power3.out'
      })

      // Scene 05: Final Hero
      .call(() => this._setScene(4))
      .to(s, {
        radialShock: 0,
        impactWave: 0,
        floorOpacity: 0.45,
        camX: 0,
        camY: 0,
        camZ: 4.35,
        camFov: 39,
        prodX: compact ? 0 : 0.78,
        prodY: compact ? 0.14 : 0.02,
        prodZ: 0.05,
        prodRotX: 0.02,
        prodRotY: -0.06,
        prodScale: compact ? 0.9 : 1.0,
        rimIntensity: 0.75,
        duration: 1.1,
        ease: 'power3.out'
      });

    this.reelTimeline = tl;
  }

  destroy() {
    if (this.introTimeline) this.introTimeline.kill();
    if (this.reelTimeline) this.reelTimeline.kill();
    for (const st of this.scrollTriggers) {
      st.kill();
    }
    this.scrollTriggers = [];
  }
}
