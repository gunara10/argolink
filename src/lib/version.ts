// ============================================================
// src/lib/version.ts — SINGLE SOURCE OF TRUTH VERSI APLIKASI
// ============================================================
// Semua tampilan versi (footer, JSON-LD, /api/version) WAJIB
// membaca dari file ini — dilarang hardcode nomor versi di
// tempat lain.
//
// Aturan (SemVer 2.0.0): MAJOR = perombakan arah produk /
// breaking change · MINOR = fitur baru · PATCH = bug fix.

export const APP_NAME = "Argolink";
export const APP_DOMAIN = "argolink.com";
export const APP_TAGLINE =
  "Pusat Perizinan Terlengkap & Terpercaya — Sertifikasi & Akreditasi PPIU & PIHK No. 1 di Indonesia";

/** Versi berjalan — tanpa prefiks "v" (SemVer murni). */
export const APP_VERSION = "3.1.0";
/** Nama rilis berjalan. */
export const RELEASE_NAME = "Flagship Trio";
/** Tanggal rilis berjalan (WIB — Asia/Jakarta). */
export const RELEASE_DATE = "2026-11-29";
/** Channel rilis: stable | beta | alpha. */
export const RELEASE_CHANNEL = "stable" as const;

export type ReleaseType = "major" | "minor" | "patch";

export interface ReleaseEntry {
  /** SemVer tanpa prefiks "v", mis. "1.4.0". */
  version: string;
  /** Tanggal rilis (WIB). */
  date: string;
  type: ReleaseType;
  /** Nama kode rilis. */
  name: string;
  /** ID task internal yang menghasilkan rilis ini. */
  taskId: string;
  /** 1–3 sorotan utama. */
  highlights: string[];
}

/**
 * Riwayat rilis era Argolink — urut TERBARU lebih dulu.
 */
export const RELEASES: ReleaseEntry[] = [
  {
    version: "3.1.0",
    date: "2026-11-29",
    type: "minor",
    name: "Flagship Trio",
    taskId: "T-FLAGSHIP-1",
    highlights: [
      "3 halaman produk unggulan full-SEO: IATA GoLite, Sertifikasi PPIU, Sertifikasi PIHK — JSON-LD Service+Offer+FAQPage, tabel perbandingan, 7 FAQ, alur proses, syarat, cross-sell trio",
      "Kebijakan harga v3.1.0: jasa inti = harga publik pasar + 5% \u2192 Rp 13,65jt / 15,75jt / 26,25jt; angka legacy (13/15,6/19,5) dikonsolidasi di katalog, guru-prompt, blog, chat & landing",
      "3 paket checkout baru + trio band di beranda + sitemap priority 1.0 + WORKLOG.md & README tersinkron ke version.ts",
    ],
  },
  {
    version: "3.0.0",
    date: "2026-11-29",
    type: "major",
    name: "Argolink Rebrand",
    taskId: "T-REBRAND-1",
    highlights: [
      "Rebrand menyeluruh dari platform brand lama \u2192 Argolink (PT Arofah Global Sistem Link) \u2014 pusat perizinan terlengkap & terpercaya, pusat sertifikasi & akreditasi PPIU & PIHK No. 1 di Indonesia",
      "Repo dibersihkan dari artefak build statis, dokumen historis, dan aset brand lama \u2014 Next.js 16 + TypeScript + Prisma 8 murni",
      "Identitas baru: logo link-zamrud-emas, domain argolink.com, asisten AI ARGO, metadata & JSON-LD disinkron ke entitas legal",
    ],
  },
];

/** Entri rilis berjalan (elemen pertama RELEASES). */
export const CURRENT_RELEASE: ReleaseEntry = RELEASES[0];

/** Statistik platform yang dikirim /api/version — singkron dengan site.ts. */
export const PLATFORM_STATS = {
  // Sinkron Task 43: lowongan aktif 7 → 8 (+1 URL) dari hitungan v1.17.1 (11.872).
  indexedUrls: 11873,
  sitemapSections: 15,
  orderableServices: 1500,
  subscriptionSkus: 6,
  languages: 30,
  aiTools: 5,
  provinces: 38,
  prismaModels: 15,
} as const;

/** Ringkasan ringkas untuk tampilan footer/chip. */
export function versionLabel(): string {
  return `v${APP_VERSION}`;
}

/** Label panjang, mis. "v1.4.0 — Version Master". */
export function versionFullLabel(): string {
  return `v${APP_VERSION} — ${RELEASE_NAME}`;
}

/** Validasi ringan format SemVer (dipakai API untuk sanity check). */
export function isSemVer(v: string): boolean {
  return /^\d+\.\d+\.\d+$/.test(v);
}
