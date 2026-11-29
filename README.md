<div align="center">

<img src="public/logo.svg" width="180" alt="Argolink — PT Arofah Global Sistem Link"/>

# Argolink

### Pusat Perizinan Terlengkap & Terpercaya
### Pusat Sertifikasi & Akreditasi PPIU & PIHK Terbaik di Indonesia No. 1

**PT Arofah Global Sistem Link** · Kota Tasikmalaya, Jawa Barat · Indonesia

<p>
  <a href="https://argolink.com">🌐 Situs Live</a> ·
  <a href="https://github.com/gunaracorp/argolink">💻 Repository</a> ·
  <a href="#-menjalankan-lokal">🚀 Menjalankan Lokal</a> ·
  <a href="#-struktur">🗺️ Struktur</a>
</p>

<img src="https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=nextdotjs" alt="Next.js 16"/>
<img src="https://img.shields.io/badge/React-19-black?style=flat-square&logo=react" alt="React 19"/>
<img src="https://img.shields.io/badge/TypeScript-5.9-3178c6?style=flat-square&logo=typescript" alt="TypeScript 5.9"/>
<img src="https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square&logo=tailwindcss" alt="Tailwind CSS 4"/>
<img src="https://img.shields.io/badge/Prisma-8_contract_first-2d3748?style=flat-square&logo=prisma" alt="Prisma 8"/>
<img src="https://img.shields.io/badge/PostgreSQL-16-336791?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL"/>

</div>

---

## ✨ Tentang

**Argolink** adalah satu pintu digital untuk seluruh layanan **PT Arofah Global Sistem Link** — kantor pusat di Kota Tasikmalaya (NIB 2503250053856, KBLI 79121), melayani **38 provinsi & 514 kabupaten/kota** di seluruh Indonesia.

| Pilar | Isi Layanan | Permukaan Produk |
| --- | --- | --- |
| 🏛️ **Perizinan & Sertifikasi** | 1.500 layanan pesan-antar (NIB, pendirian PT/CV/PMA, sertifikasi halal, BPOM, PBG/SLF, AMDAL, RKAB), langganan KepatuhanPRO, cek izin berbasis AI | `/katalog`, `/kepatuhan-pro`, `/cek-izin`, `/kbli` |
| 🕋 **Travel Ibadah (PPIU & PIHK)** | Pusat sertifikasi & akreditasi PPIU/PIHK, pendampingan perizinan travel umrah-haji, kanal resmi, glosarium, kalender kepatuhan | `/kanal-resmi`, `/glosarium`, `/kalender-kepatuhan` |
| 🤖 **Asisten AI — ARGO** | Konsultasi perizinan 24/7, cek dokumen, license checker, kalkulator biaya & pajak, roadmap 12 bulan | `/api/chat`, `/cek-dokumen`, `/kalkulator` |

Ditenagai **ARGO AI** (konsultasi & cek dokumen), 5 alat bantu AI, checkout dengan escrow, CMS blog, dan panel admin operasional — tersedia dalam **30 bahasa** dengan dark mode penuh dan palet **"Zamrud & Emas Editorial"**.

## 📊 Angka Kunci

| Metrik | Nilai | Metrik | Nilai |
| --- | --- | --- | --- |
| Layanan pesan-antar | **1.500** | Halaman terindeks | **11.873** |
| Provinsi tercakup | **38** | Kabupaten/kota | **514** |
| Bahasa antarmuka | **30** | Alat bantu AI | **5** |
| Model database | **15** | Sitemap section | **15** |

## 🧰 Teknologi

- **Next.js 16** (App Router, standalone output, React Server Components)
- **TypeScript 5.9** strict — seluruh `src/` ber-TypeScript penuh (nol PHP / HTML statis)
- **Tailwind CSS 4** + shadcn/ui (Radix) — palet token `Zamrud & Emas`
- **Prisma 8 contract-first** + **PostgreSQL** (runtime `@prisma/orm-postgres`)
- **framer-motion**, **recharts**, **lucide-react**, MDX editor untuk CMS
- **z-ai-web-dev-sdk** untuk konsultan AI ARGO (backend-only)

## 🚀 Menjalankan Lokal

Prasyarat: **Node.js ≥ 22.18**, npm, dan PostgreSQL (lokal atau cloud).

```bash
npm install                 # postinstall otomatis menjalankan prisma contract emit
cp .env.example .env        # isi DATABASE_URL (PostgreSQL) + NEXT_PUBLIC_SITE_URL
npm run db:init             # inisialisasi skema (Prisma 8 contract-first)
npm run db:sign
npm run dev                 # http://localhost:3000
```

> Di sandbox/solo dev, `predev` otomatis menjalankan `scripts/ensure-pg.sh` yang menyiapkan **embedded PostgreSQL** di `127.0.0.1:5432` beserta `.env` lokal — aman dijalankan berulang.

### Build produksi

```bash
npm run build               # prisma contract emit → verify → next build --webpack → postbuild
npm run start               # node .next/standalone/server.js
```

Output produksi berbentuk **standalone bundle** siap deploy ke Hostinger/VPS/Docker.

## 🗺️ Struktur

```
├── src/
│   ├── app/              # App Router — 60+ route (landing, katalog, admin, API)
│   ├── components/       # UI: landing, admin, catalog, seo, motion, ui (shadcn)
│   ├── lib/              # Otak platform: site.ts (SSOT brand), db, catalog, i18n, payment, seo
│   ├── prisma/           # contract.prisma (Prisma 8 contract-first)
│   └── data/             # Data layanan (layanan-500.json)
├── scripts/              # ensure-pg.sh · verify-prisma-contract.mjs · postbuild.mjs
├── public/               # Logo, OG image, manifest, robots, llms.txt
└── prisma.config.ts      # Validasi DATABASE_URL sebelum build/migrasi
```

## 🎨 Identitas Brand

| Elemen | Nilai |
| --- | --- |
| Nama brand | **Argolink** |
| Entitas legal | PT Arofah Global Sistem Link (NIB 2503250053856 · KBLI 79121) |
| Positioning | Pusat Perizinan Terlengkap & Terpercaya — Pusat Sertifikasi & Akreditasi PPIU & PIHK No. 1 Indonesia |
| Domain | `argolink.com` (canonical, HTTPS, tanpa www) |
| Palet | Zamrud & Emas — primary `oklch(0.45 0.085 168)`, gold `oklch(0.50 0.105 70)` |
| Tipografi | Playfair Display (display) · Plus Jakarta Sans (body) · Geist Mono (angka) |
| Asisten AI | **ARGO AI** — konsultan perizinan 24/7 |

SSOT seluruh identitas (URL, NAP, metrik trust, dokumen legal) ada di [`src/lib/site.ts`](src/lib/site.ts); versi aplikasi di [`src/lib/version.ts`](src/lib/version.ts).

## 📄 Lisensi

Proprietary — © 2026 PT Arofah Global Sistem Link. All rights reserved.
