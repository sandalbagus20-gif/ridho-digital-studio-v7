function sanitizeUrl(raw) {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[\w.-]+\.[a-z]{2,}/i.test(trimmed)) return `https://${trimmed}`;
  return '';
}

export function buildWhatsAppUrl(number, messageTemplate, config) {
  const digits = (number || '').replace(/[^\d]/g, '');
  if (!digits) return '';

  const text = (messageTemplate || 'Halo, saya tertarik dengan {productName}.')
    .replace(/\{productName\}/gi, config.productName || '')
    .replace(/\{brandName\}/gi, config.brandName || '');

  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function getActivePurchaseChannels(config) {
  const channels = [];

  const waUrl = buildWhatsAppUrl(config.whatsappNumber, config.whatsappMessage, config);
  if (waUrl) {
    channels.push({
      id: 'whatsapp',
      label: 'Order via WhatsApp',
      shortLabel: 'WhatsApp',
      url: waUrl,
      isPrimary: true
    });
  }

  const shopee = sanitizeUrl(config.shopeeUrl);
  if (shopee) {
    channels.push({
      id: 'shopee',
      label: 'Buy on Shopee',
      shortLabel: 'Shopee',
      url: shopee,
      isPrimary: channels.length === 0
    });
  }

  const tokopedia = sanitizeUrl(config.tokopediaUrl);
  if (tokopedia) {
    channels.push({
      id: 'tokopedia',
      label: 'Buy on Tokopedia',
      shortLabel: 'Tokopedia',
      url: tokopedia,
      isPrimary: channels.length === 0
    });
  }

  const tiktok = sanitizeUrl(config.tiktokShopUrl);
  if (tiktok) {
    channels.push({
      id: 'tiktok',
      label: 'Buy on TikTok Shop',
      shortLabel: 'TikTok Shop',
      url: tiktok,
      isPrimary: channels.length === 0
    });
  }

  const other = sanitizeUrl(config.otherPurchaseUrl);
  if (other) {
    channels.push({
      id: 'other',
      label: config.otherPurchaseLabel?.trim() || 'Official Store',
      shortLabel: config.otherPurchaseLabel?.trim() || 'Store',
      url: other,
      isPrimary: channels.length === 0
    });
  }

  return channels;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderPurchaseButtonsHtml(config, { compact = false } = {}) {
  const channels = getActivePurchaseChannels(config);
  if (channels.length === 0) {
    return `
      <div class="purchase-empty-note">
        <button type="button" class="btn btn-primary js-open-studio" data-studio-tab="pricing">
          Configure Purchase Links in Studio
        </button>
        <span class="empty-hint">Empty WhatsApp &amp; marketplace links are hidden automatically.</span>
      </div>
    `;
  }

  const list = compact ? channels.slice(0, 2) : channels;
  return `
    <div class="purchase-btn-group ${compact ? 'is-compact' : ''}">
      ${list
        .map(
          (ch) => `
          <a
            href="${escapeHtml(ch.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn ${ch.isPrimary ? 'btn-primary' : 'btn-secondary'} purchase-link channel-${ch.id}"
            data-channel="${ch.id}"
          >
            <span>${escapeHtml(ch.label)}</span>
            <span class="btn-arrow" aria-hidden="true">&#8599;</span>
          </a>
        `
        )
        .join('')}
      ${
        compact && channels.length > 2
          ? `<a href="#purchase" class="btn btn-secondary btn-sm">+${channels.length - 2} More</a>`
          : ''
      }
    </div>
  `;
}

export function renderStickyMobileBar(container, config) {
  if (!container) return;
  const channels = getActivePurchaseChannels(config);
  const priceText = `${config.currencySymbol || ''} ${config.productPrice || ''}`.trim();

  if (channels.length === 0) {
    container.innerHTML = `
      <div class="sticky-bar-inner">
        <div class="sticky-meta">
          <span class="sticky-brand">${escapeHtml(config.brandName)}</span>
          <strong class="sticky-price">${escapeHtml(priceText)}</strong>
        </div>
        <button type="button" class="btn btn-primary btn-sm js-open-studio" data-studio-tab="pricing">
          Add Buy Links
        </button>
      </div>
    `;
    return;
  }

  const primary = channels[0];
  container.innerHTML = `
    <div class="sticky-bar-inner">
      <div class="sticky-meta">
        <span class="sticky-brand">${escapeHtml(config.productName)}</span>
        <strong class="sticky-price">${escapeHtml(priceText)}</strong>
      </div>
      <div class="sticky-actions">
        <a
          href="${escapeHtml(primary.url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary btn-sm purchase-link channel-${primary.id}"
          data-channel="${primary.id}"
        >
          ${escapeHtml(primary.shortLabel)} &#8599;
        </a>
        ${
          channels.length > 1
            ? `<a href="#purchase" class="btn btn-secondary btn-sm">All (${channels.length})</a>`
            : ''
        }
      </div>
    </div>
  `;
}
