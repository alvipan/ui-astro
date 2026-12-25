import type { NavGroup } from "@asvia/ui-astro";

export type DocGroup =
  | "Getting Started"
  | "Layout & Shell"
  | "Navigation"
  | "Primitives"
  | "Actions & Feedback"
  | "Forms & Data"
  | "Overlays & Views";

export interface DocMeta {
  slug: string;
  name: string;
  summary: string;
  group: DocGroup;
  href: string;
}

export const DOCS_META: DocMeta[] = [
  {
    slug: "introduction",
    name: "Introduction",
    summary: "Gambaran arsitektur @asvia/ui-astro, daftar komponen, dan token desain.",
    group: "Getting Started",
    href: "/docs/introduction",
  },
  {
    slug: "get-started",
    name: "Get Started",
    summary: "Instalasi, konfigurasi Tailwind v4, token CSS, dan contoh pemakaian awal.",
    group: "Getting Started",
    href: "/docs/get-started",
  },
  {
    slug: "tokens",
    name: "Theme Tokens",
    summary: "Referensi variabel warna Light/Dark, pemetaan @theme Tailwind v4, tipografi, scrollbar, dan Shiki.",
    group: "Getting Started",
    href: "/docs/tokens",
  },
  {
    slug: "shell",
    name: "Shell",
    summary: "Kerangka layout utama dengan slot navbar, sidebar, main, footer, dan kontrol tema.",
    group: "Layout & Shell",
    href: "/docs/components/shell",
  },
  {
    slug: "navbar",
    name: "Navbar",
    summary: "Top bar sticky dengan tombol menu mobile, lipat sidebar, slot ikon/aksi, dan toggle tema.",
    group: "Layout & Shell",
    href: "/docs/components/navbar",
  },
  {
    slug: "sidebar",
    name: "Sidebar",
    summary: "Drawer mobile + rail desktop yang bisa dilipat dengan dukungan slot footer.",
    group: "Layout & Shell",
    href: "/docs/components/sidebar",
  },
  {
    slug: "nav",
    name: "Nav",
    summary: "Daftar tautan navigasi berkelompok dengan badge, penanda aktif, dan slot atas/bawah.",
    group: "Layout & Shell",
    href: "/docs/components/nav",
  },
  {
    slug: "section",
    name: "Section",
    summary: "Pembungkus blok bagian semantik dengan jarak vertikal, divider, dan opsi surface.",
    group: "Layout & Shell",
    href: "/docs/components/section",
  },
  {
    slug: "header",
    name: "Header",
    summary: "Kepala halaman atau bagian dengan eyebrow, heading h1–h3, subjudul, meta, dan actions.",
    group: "Layout & Shell",
    href: "/docs/components/header",
  },
  {
    slug: "breadcrumb",
    name: "Breadcrumb",
    summary: "Jejak navigasi hierarki halaman dengan pemisah chevron Lucide atau slash.",
    group: "Navigation",
    href: "/docs/components/breadcrumb",
  },
  {
    slug: "page-nav",
    name: "PageNav",
    summary: "Kartu navigasi Sebelumnya/Berikutnya untuk berpindah antar halaman atau artikel.",
    group: "Navigation",
    href: "/docs/components/page-nav",
  },
  {
    slug: "pagination",
    name: "Pagination",
    summary: "Kontrol paginasi bernomor dengan ellipsis pintar, mode tautan/event, dan ringkasan data.",
    group: "Navigation",
    href: "/docs/components/pagination",
  },
  {
    slug: "toc",
    name: "Toc",
    summary: "Daftar isi 'On this page' otomatis atau manual dengan penanda aktif saat di-scroll.",
    group: "Navigation",
    href: "/docs/components/toc",
  },
  {
    slug: "surface",
    name: "Surface",
    summary: "Wadah kartu atau panel ber-border dengan dukungan token tema light/dark.",
    group: "Primitives",
    href: "/docs/components/surface",
  },
  {
    slug: "card",
    name: "Card",
    summary: "Kartu terstruktur dengan slot media, header, body, footer, serta mode tautan href.",
    group: "Primitives",
    href: "/docs/components/card",
  },
  {
    slug: "badge",
    name: "Badge",
    summary: "Label status atau metadata ringkas dengan varian neutral, accent, dan subtle.",
    group: "Primitives",
    href: "/docs/components/badge",
  },
  {
    slug: "prose-block",
    name: "ProseBlock",
    summary: "Blok teks bacaan dengan dukungan arah auto/LTR/RTL dan tipografi serif.",
    group: "Primitives",
    href: "/docs/components/prose-block",
  },
  {
    slug: "code",
    name: "Code",
    summary: "Penampil kode dengan syntax highlighting Shiki dual-theme, nomor baris, dan tombol salin.",
    group: "Primitives",
    href: "/docs/components/code",
  },
  {
    slug: "avatar",
    name: "Avatar",
    summary: "Foto profil pengguna dengan fallback inisial otomatis, ikon Lucide, bentuk, dan indikator status.",
    group: "Primitives",
    href: "/docs/components/avatar",
  },
  {
    slug: "divider",
    name: "Divider",
    summary: "Garis pemisah horizontal atau vertikal dengan gaya solid/dashed/dotted dan label opsional.",
    group: "Primitives",
    href: "/docs/components/divider",
  },
  {
    slug: "file",
    name: "File",
    summary: "Item lampiran atau berkas dengan ikon otomatis per tipe, metadata, tautan unduh, dan slot aksi.",
    group: "Primitives",
    href: "/docs/components/file",
  },
  {
    slug: "icon",
    name: "Icon",
    summary: "Wrapper ikon opsional untuk @lucide/astro (install terpisah) maupun SVG inline kustom.",
    group: "Primitives",
    href: "/docs/components/icon",
  },
  {
    slug: "button",
    name: "Button",
    summary: "Tombol dan tautan aksi polimorfik dengan lima varian gaya, tiga ukuran, dan slot ikon.",
    group: "Actions & Feedback",
    href: "/docs/components/button",
  },
  {
    slug: "alert",
    name: "Alert",
    summary: "Banner informasi/notifikasi dengan empat tone semantik, slot aksi, dan opsi tutup.",
    group: "Actions & Feedback",
    href: "/docs/components/alert",
  },
  {
    slug: "empty",
    name: "Empty",
    summary: "Tampilan keadaan kosong untuk daftar, tabel, atau hasil pencarian tanpa data.",
    group: "Actions & Feedback",
    href: "/docs/components/empty",
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    summary: "Placeholder loading animasi pulse untuk teks, multi-baris, lingkaran, dan kartu.",
    group: "Actions & Feedback",
    href: "/docs/components/skeleton",
  },
  {
    slug: "input",
    name: "Input",
    summary: "Field teks formulir dengan label, indikator wajib, pesan bantuan/error, dan slot ikon.",
    group: "Forms & Data",
    href: "/docs/components/input",
  },
  {
    slug: "textarea",
    name: "Textarea",
    summary: "Input teks multi-baris dengan label, penghitung karakter live, resize, hint, dan error.",
    group: "Forms & Data",
    href: "/docs/components/textarea",
  },
  {
    slug: "file-input",
    name: "FileInput",
    summary: "Input unggah berkas dengan drag & drop, daftar pratinjau, hapus item, dan validasi ukuran.",
    group: "Forms & Data",
    href: "/docs/components/file-input",
  },
  {
    slug: "select",
    name: "Select",
    summary: "Dropdown custom aksesibel dengan deskripsi opsi, navigasi keyboard, dan sync input tersembunyi.",
    group: "Forms & Data",
    href: "/docs/components/select",
  },
  {
    slug: "switch",
    name: "Switch",
    summary: "Toggle switch aksesibel berbasis role='switch' dengan label, deskripsi, dan dua ukuran.",
    group: "Forms & Data",
    href: "/docs/components/switch",
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    summary: "Checkbox kustom dengan ikon Lucide Check/Minus (indeterminate), label, deskripsi, dan error.",
    group: "Forms & Data",
    href: "/docs/components/checkbox",
  },
  {
    slug: "table",
    name: "Table",
    summary: "Tabel data responsif dengan opsi striped, hoverable, compact, bordered, dan caption.",
    group: "Forms & Data",
    href: "/docs/components/table",
  },
  {
    slug: "chart",
    name: "Chart",
    summary: "Grafik SVG ringan tanpa dependensi dengan tipe bar, line, area, dan donut serta hover readout.",
    group: "Forms & Data",
    href: "/docs/components/chart",
  },
  {
    slug: "timeline",
    name: "Timeline",
    summary: "Linimasa vertikal untuk changelog, riwayat aktivitas, status progres, atau roadmap.",
    group: "Forms & Data",
    href: "/docs/components/timeline",
  },
  {
    slug: "dialog",
    name: "Dialog",
    summary: "Modal berbasis elemen native dialog dengan backdrop blur, tombol Escape, dan slot footer.",
    group: "Overlays & Views",
    href: "/docs/components/dialog",
  },
  {
    slug: "tabs",
    name: "Tabs",
    summary: "Panel tab interaktif yang aksesibel dengan varian underline/pill dan navigasi keyboard.",
    group: "Overlays & Views",
    href: "/docs/components/tabs",
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    summary: "Petunjuk singkat murni CSS saat hover/fokus dengan empat arah posisi dan panah.",
    group: "Overlays & Views",
    href: "/docs/components/tooltip",
  },
  {
    slug: "popover",
    name: "Popover",
    summary: "Panel konten mengambang klik-untuk-buka dengan posisi fleksibel, Escape, dan klik luar.",
    group: "Overlays & Views",
    href: "/docs/components/popover",
  },
];

export const DOC_GROUPS: DocGroup[] = [
  "Getting Started",
  "Layout & Shell",
  "Navigation",
  "Primitives",
  "Actions & Feedback",
  "Forms & Data",
  "Overlays & Views",
];

export function buildDocsNavGroups(activeSlug?: string): NavGroup[] {
  return DOC_GROUPS.map((group) => ({
    title: group,
    items: DOCS_META.filter((item) => item.group === group).map((item) => ({
      label: item.name,
      href: item.href,
      active: item.slug === activeSlug,
    })),
  }));
}
