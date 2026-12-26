# @asvia/ui-astro

[![npm version](https://img.shields.io/npm/v/@asvia/ui-astro.svg)](https://www.npmjs.com/package/@asvia/ui-astro)
[![license](https://img.shields.io/npm/l/@asvia/ui-astro.svg)](./LICENSE)
![Astro 5](https://img.shields.io/badge/Astro-5-FF5D01)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8)

Koleksi **36 komponen UI berbasis Astro 5 dan Tailwind CSS v4** yang ringan, modular, aksesibel, dan siap digunakan untuk berbagai jenis aplikasi web—mulai dari dashboard, situs dokumentasi, portal konten, hingga landing page.

Paket ini dirancang netral (tidak terikat pada brand, layanan autentikasi, atau skema data tertentu) serta **tanpa runtime framework JavaScript sisi klien**.

## Fitur Utama

- **Single Barrel Export** — seluruh komponen dan tipe TypeScript diimpor terpusat dari `@asvia/ui-astro`, dan stylesheet tema dari `@asvia/ui-astro/styles/tokens.css`.
- **Komposisi Berbasis Slot** — kerangka `Shell`, `Navbar`, `Sidebar`, `Nav`, `Section`, `Header`, dan `Card` berdiri sendiri sehingga mudah dirakit ulang sesuai kebutuhan.
- **Light & Dark Theme + Anti-FOUC** — menggunakan CSS custom properties (`--ui-*`) dan varian Tailwind `dark:*` (`.dark` maupun `[data-theme="dark"]`) dengan persistensi `localStorage` (`ui-astro-theme`).
- **Syntax Highlighting Bawaan** — komponen `Code` terintegrasi dengan Shiki dual-theme (`github-light` & `github-dark-dimmed`) lewat `astro:components`, nomor baris CSS yang tidak ikut tersalin, dan tombol copy.
- **Ikon Opsional (Zero Lock-in)** — komponen inti menggunakan SVG inline bawaan tanpa dependensi eksternal. `@lucide/astro` bersifat opsional (pasang terpisah di proyek konsumen bila ingin memakai ikon Lucide).
- **Scrollbar Modern & Dukungan RTL** — scrollbar tipis adaptif tema dan dukungan arah teks `auto`, `ltr`, dan `rtl` pada `ProseBlock`.
- **Aksesibel** — label terhubung, atribut ARIA, focus ring yang jelas, `Escape` untuk menutup dialog/popover/drawer, serta navigasi keyboard pada `Tabs` dan `Select`.

## Persyaratan

- `astro`: `^5.0.0`
- `tailwindcss`: `^4.0.0`

## Instalasi

```bash
# pnpm (direkomendasikan)
pnpm add @asvia/ui-astro

# npm
npm install @asvia/ui-astro

# yarn
yarn add @asvia/ui-astro
```

## Pemakaian Cepat

Impor stylesheet token sekali di layout utama, lalu ambil komponen yang dibutuhkan dari root paket `@asvia/ui-astro`. Tambahkan kelas `ui-body` pada `<body>`.

```astro
---
import "@asvia/ui-astro/styles/tokens.css";
import {
  Header,
  Nav,
  Navbar,
  Shell,
  Sidebar,
  Surface,
  type NavGroup,
} from "@asvia/ui-astro";

const navGroups: NavGroup[] = [
  {
    title: "Menu",
    items: [
      { label: "Ringkasan", href: "/", active: true },
      { label: "Dokumen", href: "/docs", badge: "Baru" },
    ],
  },
];
---

<!doctype html>
<html lang="id" class="dark" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>MyApp</title>
    <script is:inline>
      (() => {
        try {
          const saved = localStorage.getItem("ui-astro-theme");
          const dark = saved
            ? saved === "dark"
            : window.matchMedia("(prefers-color-scheme: dark)").matches;
          document.documentElement.classList.toggle("dark", dark);
          document.documentElement.dataset.theme = dark ? "dark" : "light";
        } catch {}
      })();
    </script>
  </head>
  <body class="ui-body antialiased">
    <Shell>
      <Navbar slot="navbar" brandName="MyApp" />
      <Sidebar slot="sidebar">
        <Nav groups={navGroups} />
      </Sidebar>
      <Header title="Selamat Datang" subtitle="Siap digunakan di proyek Astro 5 + Tailwind v4." />
      <Surface>Konten utama aplikasi.</Surface>
      <Fragment slot="footer">
        <span>MyApp</span>
        <span>Dibangun dengan @asvia/ui-astro</span>
      </Fragment>
    </Shell>
  </body>
</html>
```

## Kustomisasi Token Tema

Seluruh komponen membaca enam variabel warna utama dari `@asvia/ui-astro/styles/tokens.css`. Timpa nilainya setelah mengimpor `tokens.css` untuk menyesuaikan palet warna aplikasi:

| Variabel CSS | Utility Tailwind | Light | Dark | Kegunaan |
| --- | --- | --- | --- | --- |
| `--ui-bg` | `bg-bg` / `text-bg` | `#fcfaf5` | `#0f1110` | Latar halaman & teks kontras di atas aksen |
| `--ui-surface` | `bg-surface` | `#ffffff` | `#171a19` | Permukaan kartu, sidebar, modal, tabel |
| `--ui-ink` | `text-ink` / `bg-ink` | `#1c1917` | `#f5f5f4` | Teks utama & latar tooltip |
| `--ui-muted` | `text-muted` | `#57534e` | `#a8a29e` | Teks sekunder, label, placeholder |
| `--ui-accent` | `text-accent` / `bg-accent` | `#0f766e` | `#2dd4bf` | Warna sorotan utama, tombol primary, fokus |
| `--ui-border` | `border-border` | `#e7e5e4` | `#292524` | Garis batas kartu, input, tabel, divider |

Token tambahan yang tersedia: `--ui-scrollbar-thumb`, `--ui-scrollbar-thumb-hover`, `--font-sans` (`Plus Jakarta Sans`), dan `--font-serif` (`Amiri`, `Georgia`). Lihat dokumentasi lengkapnya di `/docs/tokens` pada `playground`.

```css
/* src/styles/theme.css — impor setelah @asvia/ui-astro/styles/tokens.css */
:root {
  --ui-accent: #2563eb;
}

.dark,
[data-theme="dark"] {
  --ui-accent: #60a5fa;
}
```

## Ikon Opsional (`@lucide/astro`)

`@asvia/ui-astro` **tidak mewajibkan** `@lucide/astro`. Semua ikon kecil bawaan komponen sudah memakai SVG inline.

Jika Anda ingin memakai ikon Lucide di aplikasi konsumen, pasang secara terpisah di proyek tersebut:

```bash
pnpm add @lucide/astro
```

Lalu gunakan melalui komponen `Icon` (atau kirim `<svg>` inline kustom lewat slot default tanpa memasang Lucide):

```astro
---
import Search from "@lucide/astro/icons/search";
import { Icon } from "@asvia/ui-astro";
---

<!-- Dengan @lucide/astro (opsional) -->
<Icon icon={Search} size="sm" class="text-accent" />

<!-- Tanpa @lucide/astro (SVG inline) -->
<Icon size="sm">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <circle cx="12" cy="12" r="9" />
  </svg>
</Icon>
```

## Daftar Komponen (36)

| Kategori | Komponen |
| --- | --- |
| **Layout & Shell** | `Shell`, `Navbar`, `Sidebar`, `Nav`, `Section`, `Header` |
| **Navigation** | `Breadcrumb`, `PageNav`, `Pagination`, `Toc` |
| **Primitives** | `Surface`, `Card`, `Badge`, `ProseBlock`, `Code`, `Avatar`, `Divider`, `File`, `Icon` |
| **Actions & Feedback** | `Button`, `Alert`, `Empty`, `Skeleton` |
| **Forms & Data** | `Input`, `Textarea`, `FileInput`, `Select`, `Switch`, `Checkbox`, `Table`, `Chart`, `Timeline` |
| **Overlays & Views** | `Dialog`, `Tabs`, `Tooltip`, `Popover` |

### Catatan `Table`

Untuk menghindari bug parser `@astrojs/compiler` 2.x saat memakai beberapa komponen `<Table>` dalam satu halaman, gunakan slot bernama `head`, `body`, dan `foot`:

```astro
<Table caption="Daftar Pengguna">
  <Fragment slot="head">
    <tr>
      <th>Nama</th>
      <th>Peran</th>
    </tr>
  </Fragment>
  <Fragment slot="body">
    <tr>
      <td>Rina Wijaya</td>
      <td>Designer</td>
    </tr>
  </Fragment>
</Table>
```

## Tipe TypeScript yang Diekspor

`AlignMode`, `TextSegment`, `TranslationsByLang`, `EntryType`, `NavItem`, `NavGroup`, `TabItem`, `BreadcrumbItem`, `PageNavLink`, `SelectOption`, `TimelineItem`, `TocItem`, `ChartDatum`.

## Pengembangan Lokal (Repositori)

Paket yang dipublikasikan ke npmjs hanya menyertakan `src/`, `package.json`, `README.md`, dan `LICENSE` (diatur lewat `"files": ["src"]` dan `.npmignore`). Direktori `playground/` bersifat privat dan **tidak ikut terpublish ke npmjs**.

```text
ui-astro/
├── package.json              # Paket utama @asvia/ui-astro (tanpa dependensi runtime)
├── .npmignore                # Mengecualikan playground/ & berkas pengembangan dari npm
├── pnpm-workspace.yaml
├── src/
│   ├── index.ts              # Barrel export komponen & tipe publik
│   ├── components/           # 36 komponen .astro + index.ts
│   └── styles/
│       └── tokens.css        # Token warna Light/Dark, @theme, scrollbar, Shiki
└── playground/               # Landing page & dokumentasi katalog (tidak dipublikasikan ke npm)
    ├── package.json          # @lucide/astro hanya dipasang di sini
    ├── public/
    │   ├── favicon.png       # Favicon & logo brand
    │   └── og-image.png      # Gambar Open Graph / preview media sosial
    └── src/
        ├── components/
        │   └── SeoHead.astro # Meta tag SEO, favicon, Open Graph & Twitter Card
        ├── layouts/DocsLayout.astro
        ├── lib/docs-nav.ts
        └── pages/
            ├── index.astro   # Landing page showcase
            └── docs/
                ├── introduction.astro
                ├── get-started.astro
                ├── tokens.astro
                └── components/*.astro
```

```bash
# Instal dependensi workspace
pnpm install

# Jalankan situs dokumentasi (playground) di mode development
pnpm dev

# Pemeriksaan tipe & diagnostik Astro (root & playground)
pnpm typecheck
pnpm --filter playground exec astro check

# Build produksi situs dokumentasi ke playground/dist/
pnpm build
```

Rute dokumentasi lokal setelah menjalankan `pnpm dev`:

- `/` — Landing page & live showcase interaktif
- `/docs/introduction` — Gambaran arsitektur & kategori komponen
- `/docs/get-started` — Panduan instalasi & konfigurasi Tailwind v4
- `/docs/tokens` — Referensi lengkap token tema, tipografi, scrollbar, dan Shiki
- `/docs/components/<nama>` — Halaman dokumentasi setiap komponen

## Lisensi

[MIT](./LICENSE) © 2026 Asvia
