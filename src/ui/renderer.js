import { THEME_PRESETS } from '../config/defaultProduct.js';
import { renderPurchaseButtonsHtml, renderStickyMobileBar } from './purchase.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function applyThemeTokens(config) {
  const theme = THEME_PRESETS[config.themeId] || THEME_PRESETS.obsidian;
  const root = document.documentElement;
  root.style.setProperty('--bg-primary', theme.bgPrimary);
  root.style.setProperty('--bg-secondary', theme.bgSecondary);
  root.style.setProperty('--bg-elevated', theme.bgElevated);
  root.style.setProperty('--surface-glass', theme.surfaceGlass);
  root.style.setProperty('--text-primary', theme.textPrimary);
  root.style.setProperty('--text-muted', theme.textMuted);
  root.style.setProperty('--border-subtle', theme.borderSubtle);
  root.style.setProperty('--accent-primary', config.accentColor || '#00e5ff');
  root.style.setProperty('--accent-secondary', config.secondaryAccentColor || '#8b5cf6');
}

export function renderPageContent(config, processedAsset) {
  applyThemeTokens(config);

  // Header brand
  const navBrand = document.getElementById('nav-brand-label');
  if (navBrand) {
    navBrand.textContent = config.brandName || 'STUDIO';
  }

  // Hero Section (Section 01)
  const heroCopy = document.getElementById('hero-copy-slot');
  if (heroCopy) {
    heroCopy.innerHTML = `
      <div class="eyebrow-pill">
        <span class="pulse-dot"></span>
        <span>${esc(config.brandName)} &middot; ${esc(config.tagline)}</span>
      </div>
      <h1 class="hero-title">${esc(config.mainHeadline)}</h1>
      <p class="hero-product-name">${esc(config.productName)}</p>
      <p class="hero-desc">${esc(config.productDescription)}</p>
      <div class="hero-actions">
        ${renderPurchaseButtonsHtml(config, { compact: true })}
        <button type="button" class="btn btn-ghost js-play-reel">
          <span class="reel-icon">&#9654;</span> Play 5-Scene Commercial Reel
        </button>
      </div>
      <div class="hero-telemetry">
        <span>2.5D Single-Asset WebGL Engine</span>
        <span>${processedAsset ? `${processedAsset.originalWidth}&times;${processedAsset.originalHeight}px Alpha Asset` : 'Loading Asset...'}</span>
      </div>
    `;
  }

  // Scene 02 Honest Segmentation Badge
  const segNote = document.getElementById('scene-explosion-note');
  if (segNote && processedAsset) {
    segNote.textContent = processedAsset.segmentationNote;
  }

  // Section 06: Benefits
  const benefitsGrid = document.getElementById('benefits-grid');
  if (benefitsGrid) {
    benefitsGrid.innerHTML = (config.benefits || [])
      .map(
        (b, i) => `
        <article class="glass-card benefit-card">
          <span class="card-index">0${i + 1}</span>
          <h3>${esc(b.title)}</h3>
          <p>${esc(b.description)}</p>
        </article>
      `
      )
      .join('');
  }

  // Section 07: Specifications
  const specsTable = document.getElementById('specs-list');
  if (specsTable) {
    specsTable.innerHTML = (config.specifications || [])
      .map(
        (spec) => `
        <div class="spec-row">
          <dt class="spec-label">${esc(spec.label)}</dt>
          <dd class="spec-value">${esc(spec.value)}</dd>
        </div>
      `
      )
      .join('');
  }

  // Section 08: Promotion & Pricing
  const pricingSlot = document.getElementById('pricing-card-slot');
  if (pricingSlot) {
    const currency = esc(config.currencySymbol || '');
    const price = esc(config.productPrice || '');
    const orig = (config.originalPrice || '').trim();
    const promo = (config.promotionText || '').trim();

    pricingSlot.innerHTML = `
      <div class="pricing-card glass-card">
        ${promo ? `<div class="promo-badge">${esc(promo)}</div>` : ''}
        <div class="pricing-header">
          <span class="pricing-brand">${esc(config.brandName)}</span>
          <h3>${esc(config.productName)}</h3>
        </div>
        <div class="pricing-values">
          ${orig ? `<span class="price-original">${currency} ${esc(orig)}</span>` : ''}
          <div class="price-current">${currency} ${price}</div>
        </div>
        <p class="pricing-desc">${esc(config.productDescription)}</p>
        <div class="pricing-actions">
          ${renderPurchaseButtonsHtml(config)}
        </div>
      </div>
    `;
  }

  // Section 09: FAQ
  const faqList = document.getElementById('faq-list');
  if (faqList) {
    faqList.innerHTML = (config.faqs || [])
      .map(
        (item, idx) => `
        <details class="faq-item glass-card" ${idx === 0 ? 'open' : ''}>
          <summary>${esc(item.question)}</summary>
          <p>${esc(item.answer)}</p>
        </details>
      `
      )
      .join('');
  }

  // Section 10: Final Purchase Hero
  const finalPurchaseSlot = document.getElementById('final-purchase-slot');
  if (finalPurchaseSlot) {
    const currency = esc(config.currencySymbol || '');
    finalPurchaseSlot.innerHTML = `
      <span class="scene-kicker">SCENE 05 &middot; FINAL HERO LOCKUP</span>
      <h2 class="final-brand-title">${esc(config.brandName)}</h2>
      <p class="final-product-subtitle">${esc(config.productName)}</p>
      <div class="final-price-row">
        <span class="final-price">${currency} ${esc(config.productPrice)}</span>
        ${
          config.originalPrice
            ? `<span class="final-price-strike">${currency} ${esc(config.originalPrice)}</span>`
            : ''
        }
      </div>
      <div class="final-cta-wrap">
        ${renderPurchaseButtonsHtml(config)}
      </div>
    `;
  }

  // Sticky Mobile Purchase Bar
  renderStickyMobileBar(document.getElementById('sticky-mobile-bar'), config);
}
