import './styles/tokens.css';
import './styles/main.css';
import './styles/dashboard.css';

import { THEME_PRESETS } from './config/defaultProduct.js';
import { configStore } from './config/configStore.js';
import { processProductImage } from './engine/imageProcessor.js';
import { CinematicSceneManager } from './engine/sceneManager.js';
import { HyperMotionChoreographer, SCENE_META } from './engine/choreography.js';
import { renderPageContent } from './ui/renderer.js';
import { ClientStudioDashboard } from './ui/dashboard.js';

let activeProcessedAsset = null;
let sceneManager = null;
let choreographer = null;
let dashboard = null;

function showToast(message) {
  const toast = document.getElementById('studio-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
}

function updateSceneDock(activeIndex) {
  document.querySelectorAll('#scene-dock .dock-item').forEach((btn, idx) => {
    btn.classList.toggle('is-active', idx === activeIndex);
  });
}

async function loadAndApplyProductImage(src) {
  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  try {
    activeProcessedAsset = await processProductImage(src, {
      maxDimension: isMobile ? 960 : 1360
    });
    sceneManager?.setProcessedProduct(activeProcessedAsset);
    renderPageContent(configStore.get(), activeProcessedAsset);
    document.getElementById('stage-loader')?.classList.add('is-hidden');
  } catch (err) {
    console.error('[RIDHO V7] Failed to process product image:', err);
    showToast(`Image error: ${err?.message || 'Unable to load product image'}`);
  }
}

function syncSceneTheme(config) {
  const theme = THEME_PRESETS[config.themeId] || THEME_PRESETS.obsidian;
  sceneManager?.setThemeAndAccents({
    accentPrimary: config.accentColor,
    accentSecondary: config.secondaryAccentColor,
    floorBaseColor: theme.studioFloor
  });
  document.title = `${config.brandName} — ${config.productName}`;
}

function bindGlobalDelegatedActions() {
  document.body.addEventListener('click', (e) => {
    const openBtn = e.target.closest('.js-open-studio');
    if (openBtn) {
      const tab = openBtn.dataset.studioTab || 'visual';
      dashboard?.open(tab);
      return;
    }

    const reelBtn = e.target.closest('.js-play-reel');
    if (reelBtn) {
      choreographer?.playCommercialReel();
      return;
    }

    const dockBtn = e.target.closest('#scene-dock .dock-item');
    if (dockBtn) {
      const idx = Number(dockBtn.dataset.sceneIndex);
      choreographer?.jumpToScene(idx);
    }
  });
}

function buildSceneDock() {
  const dock = document.getElementById('scene-dock');
  if (!dock) return;
  dock.innerHTML = SCENE_META.map(
    (item, idx) => `
      <button type="button" class="dock-item ${idx === 0 ? 'is-active' : ''}" data-scene-index="${idx}">
        <span class="dock-num">${item.num}</span>
        <span class="dock-label">${item.label}</span>
      </button>
    `
  ).join('');
}

async function bootstrap() {
  const initialConfig = configStore.get();
  renderPageContent(initialConfig, null);
  buildSceneDock();

  const canvas = document.getElementById('hypermotion-canvas');
  const fallbackEl = document.getElementById('webgl-fallback-stage');

  sceneManager = new CinematicSceneManager({
    canvas,
    fallbackEl,
    onStatusChange: (status) => {
      const badge = document.getElementById('engine-status-pill');
      if (badge) {
        badge.textContent = status.webgl ? 'WEBGL 2.5D ACTIVE' : '2.5D CSS FALLBACK';
      }
    }
  });

  syncSceneTheme(initialConfig);

  choreographer = new HyperMotionChoreographer({
    sceneManager,
    onSceneChange: (index) => updateSceneDock(index),
    onReelStateChange: (playing) => {
      document.querySelectorAll('.js-play-reel').forEach((btn) => {
        btn.classList.toggle('is-playing', playing);
        btn.innerHTML = playing
          ? '<span class="reel-icon">&#9632;</span> Stop Commercial Reel'
          : '<span class="reel-icon">&#9654;</span> Play 5-Scene Commercial Reel';
      });
    }
  });

  dashboard = new ClientStudioDashboard({
    rootEl: document.getElementById('studio-drawer-root'),
    configStore,
    getProcessedAsset: () => activeProcessedAsset,
    onImageReplace: async (src) => {
      await loadAndApplyProductImage(src);
      showToast('Product asset analyzed & updated in 3D stage.');
    },
    onStatus: (msg) => showToast(msg)
  });

  bindGlobalDelegatedActions();

  configStore.subscribe((cfg, meta) => {
    syncSceneTheme(cfg);
    renderPageContent(cfg, activeProcessedAsset);
    if (meta?.imageChanged) {
      loadAndApplyProductImage(cfg.imagePath);
    }
  });

  await loadAndApplyProductImage(initialConfig.imagePath);
  choreographer.init();
}

window.addEventListener('DOMContentLoaded', bootstrap);
