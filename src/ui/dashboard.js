import JSZip from 'jszip';
import { ACCENT_PRESETS, THEME_PRESETS } from '../config/defaultProduct.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export class ClientStudioDashboard {
  constructor({ rootEl, configStore, getProcessedAsset, onImageReplace, onStatus }) {
    this.rootEl = rootEl;
    this.configStore = configStore;
    this.getProcessedAsset = getProcessedAsset;
    this.onImageReplace = onImageReplace;
    this.onStatus = onStatus || (() => {});
    this.isOpen = false;
    this.activeTab = 'visual';

    this._renderShell();
  }

  open(tab) {
    if (tab) this.activeTab = tab;
    this.isOpen = true;
    this.rootEl.classList.add('is-open');
    this.rootEl.setAttribute('aria-hidden', 'false');
    this.syncFromConfig();
  }

  close() {
    this.isOpen = false;
    this.rootEl.classList.remove('is-open');
    this.rootEl.setAttribute('aria-hidden', 'true');
  }

  _renderShell() {
    this.rootEl.innerHTML = `
      <div class="studio-backdrop js-close-studio"></div>
      <aside class="studio-drawer" role="dialog" aria-label="Client Customization Studio">
        <header class="studio-header">
          <div>
            <span class="studio-badge">RIDHO STUDIO V7</span>
            <h2>Client Product Configurator</h2>
          </div>
          <button type="button" class="studio-close js-close-studio" aria-label="Close Studio">&times;</button>
        </header>

        <nav class="studio-tabs" role="tablist">
          <button type="button" class="studio-tab is-active" data-tab="visual">1. Image &amp; Style</button>
          <button type="button" class="studio-tab" data-tab="copy">2. Copy &amp; Specs</button>
          <button type="button" class="studio-tab" data-tab="pricing">3. Price &amp; Buy</button>
          <button type="button" class="studio-tab" data-tab="export">4. Save &amp; Export</button>
        </nav>

        <div class="studio-body">
          <!-- TAB 1: IMAGE & STYLE -->
          <section class="studio-pane is-active" data-pane="visual">
            <div class="studio-group">
              <label class="studio-label">Product Image (Transparent PNG / WebP)</label>
              <div class="upload-dropzone" id="studio-dropzone">
                <input type="file" id="studio-file-input" accept="image/png,image/webp,image/jpeg" hidden />
                <button type="button" class="btn btn-secondary btn-sm" id="studio-upload-btn">
                  Upload New Product Image
                </button>
                <span class="upload-hint">Drop PNG here or click to replace client product live</span>
              </div>
              <div class="preview-pair">
                <div class="preview-box">
                  <span>Processed Alpha</span>
                  <div class="checker-bg"><img id="studio-preview-color" alt="Product preview" /></div>
                </div>
                <div class="preview-box">
                  <span>2.5D Depth Map</span>
                  <div class="dark-bg"><img id="studio-preview-depth" alt="Generated depth map" /></div>
                </div>
              </div>
              <p class="studio-diag" id="studio-image-diag">Analyzing image...</p>
            </div>

            <div class="studio-group">
              <label class="studio-label">Accent Lighting Preset</label>
              <div class="preset-chips" id="studio-accent-presets">
                ${ACCENT_PRESETS.map(
                  (p) => `
                  <button type="button" class="preset-chip" data-primary="${p.primary}" data-secondary="${p.secondary}">
                    <span class="swatch-pair">
                      <i style="background:${p.primary}"></i>
                      <i style="background:${p.secondary}"></i>
                    </span>
                    ${esc(p.label)}
                  </button>
                `
                ).join('')}
              </div>
              <div class="field-row-2">
                <label class="field">
                  <span>Primary Accent</span>
                  <input type="color" id="field-accentColor" />
                </label>
                <label class="field">
                  <span>Secondary Accent</span>
                  <input type="color" id="field-secondaryAccentColor" />
                </label>
              </div>
            </div>

            <div class="studio-group">
              <label class="studio-label">Background Theme</label>
              <div class="theme-grid" id="studio-theme-presets">
                ${Object.values(THEME_PRESETS)
                  .map(
                    (t) => `
                  <button type="button" class="theme-card" data-theme-id="${t.id}">
                    <span class="theme-swatch" style="background:${t.bgPrimary}; border-color:${t.borderSubtle}"></span>
                    <span>${esc(t.label)}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          </section>

          <!-- TAB 2: COPY & SPECS -->
          <section class="studio-pane" data-pane="copy">
            <div class="field-row-2">
              <label class="field">
                <span>Brand Name</span>
                <input type="text" id="field-brandName" />
              </label>
              <label class="field">
                <span>Product Name</span>
                <input type="text" id="field-productName" />
              </label>
            </div>
            <label class="field">
              <span>Main Headline</span>
              <input type="text" id="field-mainHeadline" />
            </label>
            <label class="field">
              <span>Tagline / Edition</span>
              <input type="text" id="field-tagline" />
            </label>
            <label class="field">
              <span>Product Description</span>
              <textarea id="field-productDescription" rows="3"></textarea>
            </label>

            <div class="studio-group">
              <div class="group-head">
                <label class="studio-label">Product Benefits</label>
                <button type="button" class="btn-mini" id="add-benefit-btn">+ Add Benefit</button>
              </div>
              <div id="studio-benefits-editor" class="repeater-list"></div>
            </div>

            <div class="studio-group">
              <div class="group-head">
                <label class="studio-label">Product Specifications</label>
                <button type="button" class="btn-mini" id="add-spec-btn">+ Add Spec</button>
              </div>
              <div id="studio-specs-editor" class="repeater-list"></div>
            </div>
          </section>

          <!-- TAB 3: PRICING & PURCHASE -->
          <section class="studio-pane" data-pane="pricing">
            <div class="field-row-3">
              <label class="field">
                <span>Currency</span>
                <input type="text" id="field-currencySymbol" />
              </label>
              <label class="field">
                <span>Product Price</span>
                <input type="text" id="field-productPrice" />
              </label>
              <label class="field">
                <span>Original Price</span>
                <input type="text" id="field-originalPrice" />
              </label>
            </div>
            <label class="field">
              <span>Promotion Banner</span>
              <input type="text" id="field-promotionText" />
            </label>

            <div class="studio-group">
              <div class="group-head">
                <label class="studio-label">Purchase Channels (Empty = Hidden)</label>
                <div class="inline-btns">
                  <button type="button" class="btn-mini" id="fill-demo-links-btn">Fill Demo Links</button>
                  <button type="button" class="btn-mini" id="clear-links-btn">Clear</button>
                </div>
              </div>
              <label class="field">
                <span>WhatsApp Number (e.g. 628123456789)</span>
                <input type="text" id="field-whatsappNumber" placeholder="Leave blank to hide" />
              </label>
              <label class="field">
                <span>WhatsApp Automatic Message</span>
                <textarea id="field-whatsappMessage" rows="2"></textarea>
              </label>
              <label class="field">
                <span>Shopee URL</span>
                <input type="url" id="field-shopeeUrl" placeholder="https://shopee.co.id/..." />
              </label>
              <label class="field">
                <span>Tokopedia URL</span>
                <input type="url" id="field-tokopediaUrl" placeholder="https://tokopedia.com/..." />
              </label>
              <label class="field">
                <span>TikTok Shop URL</span>
                <input type="url" id="field-tiktokShopUrl" placeholder="https://shop.tiktok.com/..." />
              </label>
              <div class="field-row-2">
                <label class="field">
                  <span>Other Purchase URL</span>
                  <input type="url" id="field-otherPurchaseUrl" placeholder="https://..." />
                </label>
                <label class="field">
                  <span>Other Button Label</span>
                  <input type="text" id="field-otherPurchaseLabel" placeholder="Official Store" />
                </label>
              </div>
            </div>
          </section>

          <!-- TAB 4: SAVE & EXPORT -->
          <section class="studio-pane" data-pane="export">
            <div class="export-card">
              <h3>Configuration Persistence</h3>
              <p>Changes preview live immediately. Save to browser storage or reset back to the default MIXIO demo.</p>
              <div class="export-actions">
                <button type="button" class="btn btn-primary btn-sm" id="studio-save-btn">Save Configuration</button>
                <button type="button" class="btn btn-secondary btn-sm" id="studio-reset-btn">Reset to Default</button>
              </div>
            </div>

            <div class="export-card">
              <h3>Client JSON Config</h3>
              <p>Export or import a lightweight JSON profile to switch between multiple clients rapidly.</p>
              <div class="export-actions">
                <button type="button" class="btn btn-secondary btn-sm" id="studio-download-json">Download JSON</button>
                <button type="button" class="btn btn-secondary btn-sm" id="studio-import-json-btn">Import JSON</button>
                <input type="file" id="studio-import-json-input" accept="application/json" hidden />
              </div>
            </div>

            <div class="export-card">
              <h3>Export Production-Ready Package (.ZIP)</h3>
              <p>Generates a deployable Cloudflare Pages static website bundle (with your customized client config &amp; product image embedded) or a client asset package.</p>
              <div class="export-actions">
                <button type="button" class="btn btn-primary btn-sm" id="studio-export-site-zip">
                  Generate Build-Ready Website (.ZIP)
                </button>
                <button type="button" class="btn btn-secondary btn-sm" id="studio-export-project-zip">
                  Export Client Project Bundle (.ZIP)
                </button>
              </div>
              <p class="studio-diag" id="studio-export-status"></p>
            </div>
          </section>
        </div>
      </aside>
    `;

    this._bindEvents();
  }

  _bindEvents() {
    this.rootEl.querySelectorAll('.js-close-studio').forEach((el) => {
      el.addEventListener('click', () => this.close());
    });

    this.rootEl.querySelectorAll('.studio-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.dataset.tab;
        this._syncTabUi();
      });
    });

    // Simple direct-bound text/color inputs
    const directFields = [
      'brandName',
      'productName',
      'mainHeadline',
      'tagline',
      'productDescription',
      'currencySymbol',
      'productPrice',
      'originalPrice',
      'promotionText',
      'whatsappNumber',
      'whatsappMessage',
      'shopeeUrl',
      'tokopediaUrl',
      'tiktokShopUrl',
      'otherPurchaseUrl',
      'otherPurchaseLabel',
      'accentColor',
      'secondaryAccentColor'
    ];

    directFields.forEach((key) => {
      const input = this.rootEl.querySelector(`#field-${key}`);
      if (!input) return;
      input.addEventListener('input', () => {
        this.configStore.update({ [key]: input.value }, { persist: true });
      });
    });

    // Accent presets
    this.rootEl.querySelectorAll('#studio-accent-presets .preset-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const primary = btn.dataset.primary;
        const secondary = btn.dataset.secondary;
        this.configStore.update(
          { accentColor: primary, secondaryAccentColor: secondary },
          { persist: true }
        );
        this.syncFromConfig();
      });
    });

    // Theme presets
    this.rootEl.querySelectorAll('#studio-theme-presets .theme-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.configStore.update({ themeId: btn.dataset.themeId }, { persist: true });
        this.syncFromConfig();
      });
    });

    // Image Upload & Dropzone
    const fileInput = this.rootEl.querySelector('#studio-file-input');
    const uploadBtn = this.rootEl.querySelector('#studio-upload-btn');
    const dropzone = this.rootEl.querySelector('#studio-dropzone');

    uploadBtn?.addEventListener('click', () => fileInput?.click());
    fileInput?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) this._handleUploadedFile(file);
    });

    dropzone?.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('is-dragover');
    });
    dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('is-dragover'));
    dropzone?.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('is-dragover');
      const file = e.dataTransfer?.files?.[0];
      if (file) this._handleUploadedFile(file);
    });

    // Benefits & Specs repeaters
    this.rootEl.querySelector('#add-benefit-btn')?.addEventListener('click', () => {
      const current = [...(this.configStore.get().benefits || [])];
      current.push({ title: 'New Client Benefit', description: 'Editable benefit summary.' });
      this.configStore.update({ benefits: current }, { persist: true });
      this._renderRepeaters();
    });

    this.rootEl.querySelector('#add-spec-btn')?.addEventListener('click', () => {
      const current = [...(this.configStore.get().specifications || [])];
      current.push({ label: 'New Spec', value: '[Editable Value]' });
      this.configStore.update({ specifications: current }, { persist: true });
      this._renderRepeaters();
    });

    // Demo links helper (uses harmless example URLs for testing)
    this.rootEl.querySelector('#fill-demo-links-btn')?.addEventListener('click', () => {
      this.configStore.update(
        {
          whatsappNumber: '6280000000000',
          shopeeUrl: 'https://example.com/shopee-demo',
          tokopediaUrl: 'https://example.com/tokopedia-demo',
          tiktokShopUrl: 'https://example.com/tiktok-shop-demo',
          otherPurchaseUrl: 'https://example.com/official-store-demo'
        },
        { persist: true }
      );
      this.syncFromConfig();
    });

    this.rootEl.querySelector('#clear-links-btn')?.addEventListener('click', () => {
      this.configStore.update(
        {
          whatsappNumber: '',
          shopeeUrl: '',
          tokopediaUrl: '',
          tiktokShopUrl: '',
          otherPurchaseUrl: ''
        },
        { persist: true }
      );
      this.syncFromConfig();
    });

    // Save / Reset / JSON / ZIP Export
    this.rootEl.querySelector('#studio-save-btn')?.addEventListener('click', () => {
      const res = this.configStore.save();
      this._setExportMsg(res.ok ? 'Configuration saved to browser storage.' : `Save warning: ${res.error}`);
    });

    this.rootEl.querySelector('#studio-reset-btn')?.addEventListener('click', () => {
      this.configStore.reset();
      this.syncFromConfig();
      this._setExportMsg('Reset to default MIXIO demo configuration.');
    });

    this.rootEl.querySelector('#studio-download-json')?.addEventListener('click', () => {
      const cfg = this.configStore.get();
      const blob = new Blob([JSON.stringify(cfg, null, 2)], { type: 'application/json' });
      const slug = (cfg.brandName || 'client').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      downloadBlob(blob, `${slug}-config.json`);
      this._setExportMsg('Downloaded client JSON configuration.');
    });

    const jsonInput = this.rootEl.querySelector('#studio-import-json-input');
    this.rootEl.querySelector('#studio-import-json-btn')?.addEventListener('click', () => jsonInput?.click());
    jsonInput?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        this.configStore.update(parsed, { persist: true, imageChanged: Boolean(parsed.imagePath) });
        this.syncFromConfig();
        this._setExportMsg(`Imported configuration from ${file.name}.`);
      } catch (err) {
        this._setExportMsg(`Invalid JSON file: ${err?.message}`);
      }
    });

    this.rootEl.querySelector('#studio-export-project-zip')?.addEventListener('click', () => {
      this._exportProjectBundleZip();
    });

    this.rootEl.querySelector('#studio-export-site-zip')?.addEventListener('click', () => {
      this._exportBuildReadySiteZip();
    });
  }

  _handleUploadedFile(file) {
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || '');
      this.configStore.update(
        {
          imagePath: dataUrl,
          imageFileName: file.name
        },
        { persist: true, imageChanged: true }
      );
      if (this.onImageReplace) {
        await this.onImageReplace(dataUrl);
      }
      this.syncFromConfig();
    };
    reader.readAsDataURL(file);
  }

  _syncTabUi() {
    this.rootEl.querySelectorAll('.studio-tab').forEach((t) => {
      t.classList.toggle('is-active', t.dataset.tab === this.activeTab);
    });
    this.rootEl.querySelectorAll('.studio-pane').forEach((p) => {
      p.classList.toggle('is-active', p.dataset.pane === this.activeTab);
    });
  }

  syncFromConfig() {
    this._syncTabUi();
    const cfg = this.configStore.get();

    Object.keys(cfg).forEach((key) => {
      const input = this.rootEl.querySelector(`#field-${key}`);
      if (input && typeof cfg[key] === 'string') {
        input.value = cfg[key];
      }
    });

    this.rootEl.querySelectorAll('#studio-theme-presets .theme-card').forEach((card) => {
      card.classList.toggle('is-active', card.dataset.themeId === cfg.themeId);
    });

    const processed = this.getProcessedAsset?.();
    const previewColor = this.rootEl.querySelector('#studio-preview-color');
    const previewDepth = this.rootEl.querySelector('#studio-preview-depth');
    const diag = this.rootEl.querySelector('#studio-image-diag');

    if (processed) {
      if (previewColor) previewColor.src = processed.previewDataUrl;
      if (previewDepth) previewDepth.src = processed.depthPreviewUrl;
      if (diag) {
        const warn = processed.hasTransparency ? '' : ' Warning: low alpha transparency detected — transparent PNG recommended.';
        diag.textContent = `${processed.originalWidth}x${processed.originalHeight}px | Alpha ${processed.transparencyPercent}% | ${processed.segmentationNote}${warn}`;
      }
    }

    this._renderRepeaters();
  }

  _renderRepeaters() {
    const cfg = this.configStore.get();
    const benefitsEl = this.rootEl.querySelector('#studio-benefits-editor');
    if (benefitsEl) {
      benefitsEl.innerHTML = (cfg.benefits || [])
        .map(
          (b, idx) => `
          <div class="repeater-row">
            <input type="text" data-b-title="${idx}" value="${esc(b.title)}" placeholder="Benefit title" />
            <input type="text" data-b-desc="${idx}" value="${esc(b.description)}" placeholder="Description" />
            <button type="button" class="btn-del" data-b-del="${idx}" title="Remove">&times;</button>
          </div>
        `
        )
        .join('');

      benefitsEl.querySelectorAll('[data-b-title]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const list = [...this.configStore.get().benefits];
          list[Number(inp.dataset.bTitle)].title = inp.value;
          this.configStore.update({ benefits: list }, { persist: true });
        });
      });
      benefitsEl.querySelectorAll('[data-b-desc]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const list = [...this.configStore.get().benefits];
          list[Number(inp.dataset.bDesc)].description = inp.value;
          this.configStore.update({ benefits: list }, { persist: true });
        });
      });
      benefitsEl.querySelectorAll('[data-b-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const list = this.configStore.get().benefits.filter((_, i) => i !== Number(btn.dataset.bDel));
          this.configStore.update({ benefits: list }, { persist: true });
          this._renderRepeaters();
        });
      });
    }

    const specsEl = this.rootEl.querySelector('#studio-specs-editor');
    if (specsEl) {
      specsEl.innerHTML = (cfg.specifications || [])
        .map(
          (s, idx) => `
          <div class="repeater-row">
            <input type="text" data-s-label="${idx}" value="${esc(s.label)}" placeholder="Spec label" />
            <input type="text" data-s-val="${idx}" value="${esc(s.value)}" placeholder="Spec value" />
            <button type="button" class="btn-del" data-s-del="${idx}" title="Remove">&times;</button>
          </div>
        `
        )
        .join('');

      specsEl.querySelectorAll('[data-s-label]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const list = [...this.configStore.get().specifications];
          list[Number(inp.dataset.sLabel)].label = inp.value;
          this.configStore.update({ specifications: list }, { persist: true });
        });
      });
      specsEl.querySelectorAll('[data-s-val]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const list = [...this.configStore.get().specifications];
          list[Number(inp.dataset.sVal)].value = inp.value;
          this.configStore.update({ specifications: list }, { persist: true });
        });
      });
      specsEl.querySelectorAll('[data-s-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const list = this.configStore.get().specifications.filter((_, i) => i !== Number(btn.dataset.sDel));
          this.configStore.update({ specifications: list }, { persist: true });
          this._renderRepeaters();
        });
      });
    }
  }

  _setExportMsg(msg) {
    const el = this.rootEl.querySelector('#studio-export-status');
    if (el) el.textContent = msg;
    this.onStatus(msg);
  }

  async _getActiveAssetBlob() {
    const cfg = this.configStore.get();
    const res = await fetch(cfg.imagePath);
    return await res.blob();
  }

  async _exportProjectBundleZip() {
    this._setExportMsg('Packaging client project bundle...');
    try {
      const cfg = { ...this.configStore.get() };
      const assetBlob = await this._getActiveAssetBlob();
      const assetExt = cfg.imageFileName?.toLowerCase().endsWith('.webp') ? 'webp' : 'png';
      const assetRel = `public/assets/client-product.${assetExt}`;
      cfg.imagePath = `assets/client-product.${assetExt}`;

      const zip = new JSZip();
      zip.file('config/client-config.json', JSON.stringify(cfg, null, 2));
      zip.file(assetRel, assetBlob);
      zip.file(
        'DEPLOY-GUIDE.txt',
        [
          `RIDHO DIGITAL STUDIO V7 — CLIENT PROJECT BUNDLE`,
          `Brand: ${cfg.brandName}`,
          `Product: ${cfg.productName}`,
          ``,
          `1. Copy public/assets/client-product.${assetExt} into your repo's public/assets/ folder.`,
          `2. Use config/client-config.json as your client preset or import it in Client Studio.`,
          `3. Build with: npm run build (Output directory: dist) for Cloudflare Pages.`
        ].join('\n')
      );

      const blob = await zip.generateAsync({ type: 'blob' });
      const slug = (cfg.brandName || 'client').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      downloadBlob(blob, `${slug}-studio-bundle.zip`);
      this._setExportMsg('Exported client project bundle (.ZIP).');
    } catch (err) {
      this._setExportMsg(`Export failed: ${err?.message}`);
    }
  }

  async _exportBuildReadySiteZip() {
    this._setExportMsg('Building standalone Cloudflare Pages website ZIP...');
    try {
      const cfg = { ...this.configStore.get() };
      const assetBlob = await this._getActiveAssetBlob();
      const assetExt = cfg.imageFileName?.toLowerCase().endsWith('.webp') ? 'webp' : 'png';
      const exportedAssetPath = `assets/client-product.${assetExt}`;
      cfg.imagePath = exportedAssetPath;

      const zip = new JSZip();
      zip.file(exportedAssetPath, assetBlob);
      zip.file('client-config.json', JSON.stringify(cfg, null, 2));
      zip.file(
        '_headers',
        `/*\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: SAMEORIGIN\n\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n`
      );

      // Detect whether running from built production assets or Vite dev server
      const prodScripts = Array.from(document.querySelectorAll('script[type="module"][src]'))
        .map((s) => s.getAttribute('src'))
        .filter((src) => src && !src.includes('/src/') && !src.includes('@vite'));
      const prodStyles = Array.from(document.querySelectorAll('link[rel="stylesheet"][href]'))
        .map((l) => l.getAttribute('href'))
        .filter((href) => href && !href.includes('/src/'));

      if (prodScripts.length === 0) {
        // Running in Vite dev mode — include helper guide + client config + asset
        zip.file(
          'README-BUILD.txt',
          [
            'You exported from Vite development mode.',
            'To generate a pure static HTML/JS/CSS bundle directly in the browser, run `npm run build` and open `npm run preview` (or your deployed Cloudflare Pages URL), then click "Generate Build-Ready Website (.ZIP)".',
            'Your client-config.json and assets/client-product.' + assetExt + ' are already packaged in this ZIP.'
          ].join('\n\n')
        );
        const blob = await zip.generateAsync({ type: 'blob' });
        const slug = (cfg.brandName || 'client').toLowerCase().replace(/[^a-z0-9]+/g, '-');
        downloadBlob(blob, `${slug}-cloudflare-package.zip`);
        this._setExportMsg('Exported asset + config package (run via built preview for full minified dist ZIP).');
        return;
      }

      // Fetch active built JS and CSS files and rewrite index.html cleanly with embedded client config
      const docClone = document.documentElement.cloneNode(true);
      // Remove dynamic DOM inside mount slots so exported index.html boots cleanly
      const embeddedScript = document.createElement('script');
      embeddedScript.id = 'ridho-embedded-config';
      embeddedScript.type = 'application/json';
      embeddedScript.textContent = JSON.stringify(cfg);

      for (const src of prodScripts) {
        const cleanPath = src.replace(/^\.\//, '');
        const resp = await fetch(src);
        const buf = await resp.arrayBuffer();
        zip.file(cleanPath, buf);
      }

      for (const href of prodStyles) {
        const cleanPath = href.replace(/^\.\//, '');
        const resp = await fetch(href);
        const buf = await resp.arrayBuffer();
        zip.file(cleanPath, buf);
      }

      const headEl = docClone.querySelector('head');
      const existingEmbed = docClone.querySelector('#ridho-embedded-config');
      if (existingEmbed) existingEmbed.remove();
      headEl?.appendChild(embeddedScript);

      const studioRootClone = docClone.querySelector('#studio-drawer-root');
      studioRootClone?.classList.remove('is-open');
      studioRootClone?.setAttribute('aria-hidden', 'true');

      const titleEl = headEl?.querySelector('title');
      if (titleEl) titleEl.textContent = `${cfg.brandName} — ${cfg.productName}`;

      zip.file('index.html', `<!doctype html>\n${docClone.outerHTML}`);

      const blob = await zip.generateAsync({ type: 'blob' });
      const slug = (cfg.brandName || 'client').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      downloadBlob(blob, `${slug}-build-ready-site.zip`);
      this._setExportMsg('Generated build-ready Cloudflare Pages website (.ZIP)! Ready to upload.');
    } catch (err) {
      this._setExportMsg(`Build export failed: ${err?.message}`);
    }
  }
}
