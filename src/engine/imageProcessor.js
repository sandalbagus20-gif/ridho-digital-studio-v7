/**
 * Client-side transparent PNG/WebP analyzer, 2.5D depth-map generator,
 * luminous highlight detector, and honest connected-component segmenter.
 */

function loadHtmlImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (/^https?:\/\//i.test(src)) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load product image: ${src.slice(0, 80)}`));
    img.src = src;
  });
}

function createCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  return canvas;
}

/**
 * Computes a normalized 0..1 Chamfer 3-4 distance transform from transparent boundary pixels
 * combined with luminance micro-relief so the 2.5D mesh has smooth, tear-free volume.
 */
function buildDepthAndMaskCanvases(croppedCanvas, targetWidth, targetHeight) {
  const ctx = croppedCanvas.getContext('2d', { willReadFrequently: true });
  const { width, height } = croppedCanvas;
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;

  // Work on a compact grid (max 320px) for fast O(N) distance transform on mobile CPUs
  const scale = Math.min(1, 320 / Math.max(width, height));
  const gw = Math.max(16, Math.round(width * scale));
  const gh = Math.max(16, Math.round(height * scale));
  const smallCanvas = createCanvas(gw, gh);
  const sctx = smallCanvas.getContext('2d', { willReadFrequently: true });
  sctx.drawImage(croppedCanvas, 0, 0, gw, gh);
  const sdata = sctx.getImageData(0, 0, gw, gh).data;

  const INF = 1e6;
  const dist = new Float32Array(gw * gh);
  const alphaMask = new Uint8Array(gw * gh);

  for (let i = 0; i < gw * gh; i++) {
    const a = sdata[i * 4 + 3];
    if (a > 24) {
      alphaMask[i] = 1;
      dist[i] = INF;
    } else {
      alphaMask[i] = 0;
      dist[i] = 0;
    }
  }

  // Forward pass (Chamfer 3-4)
  for (let y = 1; y < gh - 1; y++) {
    const row = y * gw;
    for (let x = 1; x < gw - 1; x++) {
      const idx = row + x;
      if (dist[idx] === 0) continue;
      let d = dist[idx];
      d = Math.min(d, dist[idx - 1] + 3);
      d = Math.min(d, dist[idx - gw] + 3);
      d = Math.min(d, dist[idx - gw - 1] + 4);
      d = Math.min(d, dist[idx - gw + 1] + 4);
      dist[idx] = d;
    }
  }

  // Backward pass
  let maxDist = 1;
  for (let y = gh - 2; y >= 1; y--) {
    const row = y * gw;
    for (let x = gw - 2; x >= 1; x--) {
      const idx = row + x;
      if (dist[idx] === 0) continue;
      let d = dist[idx];
      d = Math.min(d, dist[idx + 1] + 3);
      d = Math.min(d, dist[idx + gw] + 3);
      d = Math.min(d, dist[idx + gw - 1] + 4);
      d = Math.min(d, dist[idx + gw + 1] + 4);
      dist[idx] = d;
      if (d < INF && d > maxDist) maxDist = d;
    }
  }

  const depthSmall = createCanvas(gw, gh);
  const dctx = depthSmall.getContext('2d');
  const dImg = dctx.createImageData(gw, gh);

  const maskSmall = createCanvas(gw, gh);
  const mctx = maskSmall.getContext('2d');
  const mImg = mctx.createImageData(gw, gh);

  for (let y = 0; y < gh; y++) {
    const ny = 1 - y / Math.max(1, gh - 1); // higher elements closer in 2.5D composition
    for (let x = 0; x < gw; x++) {
      const i = y * gw + x;
      const p = i * 4;
      const r = sdata[p];
      const g = sdata[p + 1];
      const b = sdata[p + 2];
      const a = sdata[p + 3];

      if (a <= 12) {
        dImg.data[p] = 0;
        dImg.data[p + 1] = 0;
        dImg.data[p + 2] = 0;
        dImg.data[p + 3] = 255;

        mImg.data[p] = 0;
        mImg.data[p + 1] = 0;
        mImg.data[p + 2] = 0;
        mImg.data[p + 3] = 255;
        continue;
      }

      const normDist = Math.min(1, dist[i] / (maxDist * 0.82));
      const smoothRelief = Math.pow(normDist, 0.65);
      const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

      // Combine boundary volume + subtle vertical layering + specular relief
      const depthVal = Math.max(0, Math.min(1, smoothRelief * 0.72 + ny * 0.16 + luma * 0.12));
      const dByte = Math.round(depthVal * 255);
      dImg.data[p] = dByte;
      dImg.data[p + 1] = dByte;
      dImg.data[p + 2] = dByte;
      dImg.data[p + 3] = 255;

      // Mask channels: R = edge rim, G = luminous LED / cyan highlight, B = vertical strata
      const edgeRim = Math.max(0, 1 - normDist * 2.4);
      const cyanGlow = Math.max(0, (g * 0.55 + b * 0.65 - r * 0.85) / 255);
      const brightGlow = Math.max(0, luma - 0.72) * 2.2;
      const ledMask = Math.min(1, cyanGlow * 1.9 + brightGlow * 0.55);

      mImg.data[p] = Math.round(edgeRim * 255);
      mImg.data[p + 1] = Math.round(ledMask * 255);
      mImg.data[p + 2] = Math.round(ny * 255);
      mImg.data[p + 3] = 255;
    }
  }

  dctx.putImageData(dImg, 0, 0);
  mctx.putImageData(mImg, 0, 0);

  // Upscale smoothly to match aspect ratio (512px max for fast shader sampling)
  const outScale = Math.min(1, 512 / Math.max(targetWidth, targetHeight));
  const ow = Math.max(32, Math.round(targetWidth * outScale));
  const oh = Math.max(32, Math.round(targetHeight * outScale));

  const depthCanvas = createCanvas(ow, oh);
  const depthOutCtx = depthCanvas.getContext('2d');
  depthOutCtx.filter = 'blur(2px)';
  depthOutCtx.drawImage(depthSmall, 0, 0, ow, oh);

  const maskCanvas = createCanvas(ow, oh);
  const maskOutCtx = maskCanvas.getContext('2d');
  maskOutCtx.filter = 'blur(1px)';
  maskOutCtx.drawImage(maskSmall, 0, 0, ow, oh);

  return {
    depthCanvas,
    maskCanvas,
    alphaMask,
    gridW: gw,
    gridH: gh,
    rawAlphaPixels: data.length / 4
  };
}

/**
 * Runs BFS connected-component detection on the alpha silhouette.
 * Only isolates components if >= 2 genuinely separated alpha islands exist.
 */
function detectConnectedIslands(croppedCanvas, alphaMask, gw, gh) {
  const totalOpaque = alphaMask.reduce((acc, v) => acc + v, 0);
  if (totalOpaque === 0) return [];

  const visited = new Uint8Array(gw * gh);
  const islands = [];
  const queue = new Int32Array(gw * gh);

  for (let i = 0; i < gw * gh; i++) {
    if (alphaMask[i] === 0 || visited[i]) continue;

    let head = 0;
    let tail = 0;
    queue[tail++] = i;
    visited[i] = 1;

    let count = 0;
    let minX = gw;
    let minY = gh;
    let maxX = 0;
    let maxY = 0;

    while (head < tail) {
      const cur = queue[head++];
      count++;
      const cx = cur % gw;
      const cy = (cur - cx) / gw;
      if (cx < minX) minX = cx;
      if (cy < minY) minY = cy;
      if (cx > maxX) maxX = cx;
      if (cy > maxY) maxY = cy;

      const neighbors = [
        cx > 0 ? cur - 1 : -1,
        cx + 1 < gw ? cur + 1 : -1,
        cy > 0 ? cur - gw : -1,
        cy + 1 < gh ? cur + gw : -1
      ];

      for (const n of neighbors) {
        if (n >= 0 && alphaMask[n] === 1 && !visited[n]) {
          visited[n] = 1;
          queue[tail++] = n;
        }
      }
    }

    if (count / totalOpaque >= 0.025) {
      islands.push({
        minX,
        minY,
        maxX,
        maxY,
        coverage: count / totalOpaque,
        gridMask: visited,
        seed: i
      });
    }
  }

  // If only 1 connected silhouette exists (e.g. MIXIO earbuds overlapping case),
  // return empty so the engine preserves the coherent image without ugly cutout holes.
  if (islands.length < 2) {
    return [];
  }

  // Extract each truly separated island into its own cropped canvas with normalized offsets
  const cw = croppedCanvas.width;
  const ch = croppedCanvas.height;
  const extracted = [];

  for (let idx = 0; idx < Math.min(islands.length, 6); idx++) {
    const isl = islands[idx];
    const sx = Math.max(0, Math.floor((isl.minX / gw) * cw) - 4);
    const sy = Math.max(0, Math.floor((isl.minY / gh) * ch) - 4);
    const ex = Math.min(cw, Math.ceil(((isl.maxX + 1) / gw) * cw) + 4);
    const ey = Math.min(ch, Math.ceil(((isl.maxY + 1) / gh) * ch) + 4);
    const iw = Math.max(16, ex - sx);
    const ih = Math.max(16, ey - sy);

    const islandCanvas = createCanvas(iw, ih);
    const ictx = islandCanvas.getContext('2d');
    ictx.drawImage(croppedCanvas, sx, sy, iw, ih, 0, 0, iw, ih);

    // Normalized center relative to master cropped canvas (-0.5 .. +0.5)
    const centerX = (sx + iw / 2) / cw - 0.5;
    const centerY = 0.5 - (sy + ih / 2) / ch;

    extracted.push({
      id: `island-${idx}`,
      canvas: islandCanvas,
      width: iw,
      height: ih,
      normWidth: iw / cw,
      normHeight: ih / ch,
      offsetX: centerX,
      offsetY: centerY
    });
  }

  return extracted;
}

export async function processProductImage(src, { maxDimension = 1280 } = {}) {
  const img = await loadHtmlImage(src);
  const origW = img.naturalWidth || img.width;
  const origH = img.naturalHeight || img.height;

  const downScale = Math.min(1, maxDimension / Math.max(origW, origH));
  const workW = Math.max(32, Math.round(origW * downScale));
  const workH = Math.max(32, Math.round(origH * downScale));

  const workCanvas = createCanvas(workW, workH);
  const wctx = workCanvas.getContext('2d', { willReadFrequently: true });
  wctx.drawImage(img, 0, 0, workW, workH);

  const raw = wctx.getImageData(0, 0, workW, workH).data;
  let minX = workW;
  let minY = workH;
  let maxX = 0;
  let maxY = 0;
  let transparentPixels = 0;
  const totalPixels = workW * workH;

  for (let y = 0; y < workH; y++) {
    for (let x = 0; x < workW; x++) {
      const a = raw[(y * workW + x) * 4 + 3];
      if (a <= 14) {
        transparentPixels++;
      } else {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX <= minX || maxY <= minY) {
    minX = 0;
    minY = 0;
    maxX = workW - 1;
    maxY = workH - 1;
  }

  const pad = Math.round(Math.max(workW, workH) * 0.025);
  const cx = Math.max(0, minX - pad);
  const cy = Math.max(0, minY - pad);
  const cw = Math.min(workW - cx, maxX - minX + 1 + pad * 2);
  const ch = Math.min(workH - cy, maxY - minY + 1 + pad * 2);

  const croppedCanvas = createCanvas(cw, ch);
  const cctx = croppedCanvas.getContext('2d');
  cctx.drawImage(workCanvas, cx, cy, cw, ch, 0, 0, cw, ch);

  const { depthCanvas, maskCanvas, alphaMask, gridW, gridH } = buildDepthAndMaskCanvases(
    croppedCanvas,
    cw,
    ch
  );

  const islands = detectConnectedIslands(croppedCanvas, alphaMask, gridW, gridH);
  const transparencyRatio = transparentPixels / totalPixels;

  return {
    sourceUrl: src,
    originalWidth: origW,
    originalHeight: origH,
    processedWidth: cw,
    processedHeight: ch,
    aspectRatio: cw / ch,
    hasTransparency: transparencyRatio > 0.05,
    transparencyPercent: Math.round(transparencyRatio * 100),
    islandCount: islands.length > 0 ? islands.length : 1,
    segmentationMode: islands.length >= 2 ? 'isolated-islands' : 'coherent-strata',
    segmentationNote:
      islands.length >= 2
        ? `${islands.length} independent transparent components isolated cleanly.`
        : 'Single connected silhouette preserved intact — using 2.5D depth-strata relief and optical refraction layers without masking artifacts.',
    colorCanvas: croppedCanvas,
    depthCanvas,
    maskCanvas,
    islands,
    previewDataUrl: croppedCanvas.toDataURL('image/png'),
    depthPreviewUrl: depthCanvas.toDataURL('image/png')
  };
}
