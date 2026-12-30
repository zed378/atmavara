# Atmavara Law Firm

Website profil statis dwibahasa (Inggris & Indonesia) untuk **Atmavara Law Firm**, firma hukum di Indonesia yang menangani energi, pertambangan, konstruksi, perdata, pidana, dan hukum administrasi negara.

Dibangun dengan **SvelteKit 3**, **Svelte 5**, dan **Vite 8** menggunakan `@sveltejs/adapter-static`, lalu disajikan melalui **Nginx** di dalam container **Docker**.

## Fitur Utama

- **Dwibahasa (EN / ID)** — Halaman bahasa Inggris di root (`/`) dan bahasa Indonesia di `/id/*`.
- **Situs statis (SSG)** — Seluruh halaman di-build menjadi file statis siap deploy via `@sveltejs/adapter-static`.
- **Komponen interaktif** — Termasuk `SiteMap`, `Checklists`, `ReadinessTest`, `RiskChain`, dan `WhatsAppForm`.
- **Kompatibilitas URL lama** — Konfigurasi [nginx.conf](nginx.conf) mengalihkan tautan `.html` dan trailing slash lama (seperti `about.html` dan `id/index.html`) dengan HTTP `301`.

## Struktur Proyek

```text
.
├── src/
│   ├── app.html
│   ├── hooks.server.js
│   └── lib/
│       ├── components/     # Checklists, Footer, Header, ReadinessTest, RiskChain, SiteMap, WhatsAppForm
│       ├── data.js         # Data konten terstruktur (EN & ID)
│       └── reveal.js       # Helper animasi reveal
│   └── routes/             # Halaman EN (/) dan ID (/id/*)
├── static/                 # Aset statis (CSS, font lokal, gambar)
├── legacy/                 # Arsip versi situs statis sebelumnya
├── Dockerfile              # Multi-stage build (Node 24 Alpine → Nginx 1.28 Alpine)
├── nginx.conf              # Konfigurasi server Nginx dan redirect URL
├── package.json
└── vite.config.js
```

## Daftar Halaman

Tersedia untuk bahasa Inggris (`/`) dan bahasa Indonesia (`/id`):

- `/` & `/id` — Beranda
- `/about` — Tentang firma
- `/services` — Layanan & bidang praktik
- `/team` — Tim advokat
- `/insights` — Artikel & wawasan hukum
  - `/article-inspection-minutes`
  - `/article-permit-and-clearing`
  - `/article-before-you-buy`
- `/tools` — Perangkat bantu (checklist, tes kesiapan, dll.)
- `/contact` — Kontak & formulir WhatsApp
- `/legal` — Informasi hukum

## Menjalankan Secara Lokal

### Prasyarat

- **Node.js** `>= 22.17`
- **npm**

### Langkah

```bash
# Install dependensi
npm install

# Jalankan server pengembangan
npm run dev

# Build versi produksi (output ke folder build/)
npm run build

# Pratinjau hasil build produksi
npm run preview
```

## Deploy dengan Docker

Dockerfile menggunakan multi-stage build (`node:24-alpine` untuk build dan `nginx:1.28-alpine` untuk menyajikan file statis di port `80`).

```bash
# Build image
docker build -t atmavara-law-firm .

# Jalankan container
docker run -d -p 8080:80 --name atmavara atmavara-law-firm
```

Akses aplikasi di `http://localhost:8080`. Container dilengkapi `HEALTHCHECK` ke `http://127.0.0.1/`.

## Lisensi Font

Font lokal yang disertakan (EB Garamond dan Inter) memiliki file lisensi di dalam `static/fonts/`:
- `LISENSI-EB-Garamond.txt`
- `LISENSI-Inter.txt`
