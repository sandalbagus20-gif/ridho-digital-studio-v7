# RIDHO DIGITAL STUDIO — V7 CINEMATIC HYPERMOTION LANDING PAGE GENERATOR

Generator landing page produk komersial bergaya iklan mewah (*luxury commercial product ad*) berbasis **Three.js + WebGL + GLSL Shaders + GSAP ScrollTrigger + Vite**. Dirancang agar **satu foto produk transparan (PNG/WebP)** cukup untuk menghasilkan pengalaman animasi 2.5D HyperMotion yang sinematik tanpa video AI berbayar, tanpa backend wajib, dan siap deploy gratis ke **Cloudflare Pages**.

---

## 1. Kemampuan & Prinsip Kejujuran 2.5D Single-Image

Aplikasi ini menggunakan foto produk asli klien (`public/assets/mixio-wireless-earbuds.png` sebagai demo awal MIXIO) secara langsung tanpa mengganti logo, bentuk, proporsi, atau warna produk.

- **Deteksi Transparansi & Bounding Box Otomatis** (`src/engine/imageProcessor.js`): Memotong area kosong berlebih secara presisi dan mendeteksi area LED/sorotan bercahaya agar shader dapat memancarkan denyut cahaya lembut pada indikator produk.
- **Pembuatan Depth Map 2.5D Lokal**: Menghasilkan *pseudo-depth relief* menggunakan algoritma *Chamfer Distance Transform* dari tepi alfa sehingga saat kamera melakukan *dolly-in* atau *orbit*, produk menunjukkan kedalaman 2.5D nyata tanpa distorsi atau geometri palsu.
- **Segmentasi Komponen Jujur**:
  - Jika gambar PNG memiliki beberapa bagian yang terpisah oleh ruang transparan (`>= 2` pulau alfa terpisah), sistem otomatis mengekstrak tiap bagian agar terbang terpisah di Scene 02.
  - Jika gambar produk berupa satu siluet terhubung (seperti gambar demo MIXIO di mana casing putih, casing hitam, dan dua earbud saling bersinggungan), sistem **tidak memotong paksa** atau menciptakan lubang artefak. Sebagai gantinya, sistem menjaga keutuhan gambar asli dan menjalankan ekspansi *2.5D Depth-Strata* serta *Optical Refraction Echo Layers* yang bergerak ke berbagai arah lalu menyatu kembali dengan mulus.

---

## 2. Lima Adegan Sinematik HyperMotion (5-Scene Choreography)

Seluruh animasi disinkronkan dengan scroll (`GSAP ScrollTrigger`) dan dapat diputar otomatis melalui tombol **Play 5-Scene Commercial Reel**:

1. **Scene 01 — Macro Reveal (`#scene-reveal`)**: Dimulai dari kegelapan total, muncul sorotan sinar tipis aksen cyan, kamera melakukan *dolly-in* agresif, produk muncul dan maju dengan skala perspektif terkontrol, disapu cahaya kontur GLSL, diakhiri *micro-impact* kamera.
2. **Scene 02 — HyperMotion Explosion (`#scene-explosion`)**: Menggunakan *GSAP speed ramping* (akselerasi cepat → jeda *slow-motion* di udara → *snap-back* presisi) dengan dorongan kedalaman 2.5D, lapisan refraksi/komponen independen, jejak garis cahaya (*light streaks*), dan semburan partikel GPU.
3. **Scene 03 — Dynamic Orbit (`#scene-orbit`)**: Kamera mengorbit secara perspektif 2.5D di sekitar produk di atas lantai studio reflektif dengan bayangan kontak dinamis dan dua lampu *rim* yang bergerak mengelilingi siluet produk.
4. **Scene 04 — Energy Impact (`#scene-impact`)**: Produk melesat masuk ke frame dengan hentakan kamera (*camera shake*), memicu cincin gelombang kejut plasma GLSL (*cyan & violet*), distorsi kromatik prosedural pada permukaan, dan ledakan partikel radial.
5. **Scene 05 — Final Hero (`#purchase`)**: Produk kembali ke komposisi iklan utama yang tenang dengan gerakan mengambang lembut, pencahayaan seimbang, tipografi merek/produk, harga promo, dan tombol pembelian aktif.

---

## 3. Arsitektur Proyek Modular

```text
RIDHO-DIGITAL-STUDIO-V7/
├── MIXIO Wireless Earbuds Showcase.png   # Aset asli referensi klien
├── scripts/
│   └── sync-assets.mjs                   # Deteksi & salin otomatis gambar ke public/assets/
├── public/
│   ├── assets/mixio-wireless-earbuds.png # Aset publik terkonfigurasi
│   └── _headers                          # Header keamanan & cache Cloudflare Pages
├── src/
│   ├── config/
│   │   ├── defaultProduct.js             # Preset demo MIXIO & tema warna mewah
│   │   └── configStore.js                # Penyimpanan localStorage & embedded config
│   ├── engine/
│   │   ├── imageProcessor.js             # Analisis PNG, depth map 2.5D, segmentasi pulau
│   │   ├── shaders.js                    # GLSL ShaderMaterial (2.5D relief, beam, shockwave, floor)
│   │   ├── particleSystem.js             # Partikel GPU BufferGeometry & light streaks
│   │   ├── sceneManager.js               # Renderer Three.js, kamera, DPR adaptif, WebGL fallback
│   │   └── choreography.js               # 5-scene GSAP ScrollTrigger + Commercial Auto-Reel
│   ├── ui/
│   │   ├── purchase.js                   # Link WhatsApp (wa.me), Shopee, Tokopedia, TikTok & sticky mobile bar
│   │   ├── renderer.js                   # Render dinamis 10 bagian landing page
│   │   └── dashboard.js                  # Client Studio Dashboard + Export ZIP (JSZip)
│   ├── styles/
│   │   ├── tokens.css                    # Variabel tema & tipografi
│   │   ├── main.css                      # Layout editorial responsif & sticky mobile bar
│   │   └── dashboard.css                 # Gaya panel Client Studio
│   └── main.js                           # Bootstrap aplikasi
├── index.html
├── package.json
└── vite.config.js
```

---

## 4. Panduan Menggunakan Client Studio Dashboard

Klik tombol **Client Studio** di pojok kanan atas untuk mengganti produk menjadi milik klien baru tanpa menyentuh kode:

1. **Tab 1 — Image & Style**: Unggah PNG/WebP transparan klien, lihat pratinjau hasil *crop* dan *2.5D Depth Map*, pilih warna aksen (*Cyan/Violet, Gold, Emerald, dll.*), dan pilih tema latar (*Obsidian Void, Midnight Carbon, Deep Sapphire, Nocturne Plum*).
2. **Tab 2 — Copy & Specs**: Ubah nama merek, nama produk, headline, deskripsi, daftar keunggulan (*Benefits*), dan spesifikasi (*Specifications*).
3. **Tab 3 — Price & Buy**: Isi harga jual, harga coret, teks promo, nomor WhatsApp + pesan otomatis, serta URL **Shopee**, **Tokopedia**, **TikTok Shop**, atau toko lainnya.
   - *Catatan*: Tombol pembelian yang URL/nomornya dikosongkan akan **disembunyikan otomatis**.
4. **Tab 4 — Save & Export**:
   - **Save Configuration**: Menyimpan perubahan ke browser (`localStorage`).
   - **Reset to Default**: Mengembalikan ke konfigurasi demo awal MIXIO.
   - **Download / Import JSON**: Simpan atau muat profil klien dalam format `.json`.
   - **Generate Build-Ready Website (.ZIP)**: Saat dijalankan dari hasil build produksi (`npm run build` / `npm run preview` / Cloudflare Pages), fitur ini mengemas `index.html` (dengan konfigurasi & gambar klien tertanam), aset JS/CSS, dan `_headers` ke dalam file `.zip` yang siap langsung di-upload ke Cloudflare Pages.

---

## 5. Menjalankan di Komputer Lokal

Pastikan **Node.js** (disarankan v18+) sudah terpasang.

```bash
# 1. Sinkronisasi aset gambar root ke public/assets (opsional jika menambah foto baru)
npm run sync-assets

# 2. Pasang seluruh dependensi
npm install

# 3. Jalankan server pengembangan lokal
npm run dev

# 4. Bangun versi produksi ke folder dist/
npm run build

# 5. Uji hasil build produksi secara lokal
npm run preview
```

*(Catatan Windows PowerShell: Jika eksekusi `npm` diblokir ExecutionPolicy, gunakan `npm.cmd install`, `npm.cmd run dev`, `npm.cmd run build`, dan `npm.cmd run preview`.)*

---

## 6. Deployment Gratis ke GitHub & Cloudflare Pages

Proyek ini **tidak memerlukan backend, API berbayar, atau secret key**.

1. **Upload ke GitHub**:
   - Inisialisasi repositori Git di folder proyek (`git init`, `git add .`, `git commit -m "Initial V7"`).
   - Push ke repositori GitHub milik Anda (`.gitignore` sudah mengecualikan `node_modules/`, `dist/`, dan file `.zip`).
2. **Deploy ke Cloudflare Pages**:
   - Masuk ke dashboard **Cloudflare Pages** → **Create application** → **Connect to Git** → pilih repositori Anda.
   - Gunakan konfigurasi build berikut:
     - **Framework preset**: `Vite` (atau `None`)
     - **Build command**: `npm run build`
     - **Build output directory**: `dist`
   - Klik **Save and Deploy**. Situs akan aktif gratis dengan HTTPS dan CDN global.
