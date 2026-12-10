import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const assetsDir = path.join(rootDir, 'public', 'assets');
const manifestPath = path.join(assetsDir, 'asset-manifest.json');

fs.mkdirSync(assetsDir, { recursive: true });

const supportedExts = new Set(['.png', '.webp']);
const rootImages = fs
  .readdirSync(rootDir, { withFileTypes: true })
  .filter((entry) => entry.isFile() && supportedExts.has(path.extname(entry.name).toLowerCase()))
  .map((entry) => entry.name)
  .sort();

if (rootImages.length === 0) {
  console.log('[sync-assets] No root product image found. Keeping existing public/assets files.');
  process.exit(0);
}

const sourceFile = rootImages[0];
const slugName = sourceFile
  .toLowerCase()
  .replace(/showcase/gi, '')
  .replace(/[^a-z0-9.]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .replace(/-+\./g, '.');

const targetFile = slugName || 'product-hero.png';
const sourcePath = path.join(rootDir, sourceFile);
const targetPath = path.join(assetsDir, targetFile);

fs.copyFileSync(sourcePath, targetPath);

const manifest = {
  detectedSource: sourceFile,
  publicPath: `assets/${targetFile}`,
  syncedAt: new Date().toISOString()
};

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
console.log(`[sync-assets] Copied "${sourceFile}" -> "public/assets/${targetFile}"`);
