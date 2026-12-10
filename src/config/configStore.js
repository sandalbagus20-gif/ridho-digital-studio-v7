import { cloneDefaultConfig, THEME_PRESETS } from './defaultProduct.js';

const STORAGE_KEY = 'ridho_studio_v7_client_config';

function isPlainObject(val) {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

function mergeConfig(base, patch) {
  const result = { ...base };
  if (!isPlainObject(patch)) return result;

  for (const key of Object.keys(base)) {
    if (patch[key] !== undefined) {
      if (Array.isArray(base[key]) && Array.isArray(patch[key])) {
        result[key] = patch[key].map((item) => (isPlainObject(item) ? { ...item } : item));
      } else {
        result[key] = patch[key];
      }
    }
  }
  return result;
}

export class ConfigStore {
  constructor() {
    this.listeners = new Set();
    this.config = this.loadInitial();
  }

  loadInitial() {
    let base = cloneDefaultConfig();
    try {
      const embedded = document.getElementById('ridho-embedded-config');
      if (embedded?.textContent) {
        base = mergeConfig(base, JSON.parse(embedded.textContent));
      }
    } catch {
      // Ignore malformed embedded config
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      return mergeConfig(base, parsed);
    } catch {
      return base;
    }
  }

  get() {
    return this.config;
  }

  getTheme() {
    return THEME_PRESETS[this.config.themeId] || THEME_PRESETS.obsidian;
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify(meta = {}) {
    for (const fn of this.listeners) {
      fn(this.config, meta);
    }
  }

  update(patch, meta = { persist: true }) {
    this.config = mergeConfig(this.config, patch);
    if (meta.persist !== false) {
      this.save();
    }
    this.notify(meta);
    return this.config;
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.config));
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err?.message || 'Storage quota exceeded' };
    }
  }

  reset() {
    this.config = cloneDefaultConfig();
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    this.notify({ reset: true, imageChanged: true });
    return this.config;
  }
}

export const configStore = new ConfigStore();
