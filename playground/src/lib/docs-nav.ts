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
    summary: "Overview of the @asvia/ui-astro architecture, component list, and design tokens.",
    group: "Getting Started",
    href: "/docs/introduction",
  },
  {
    slug: "get-started",
    name: "Get Started",
    summary: "Installation, Tailwind v4 configuration, CSS tokens, and initial usage examples.",
    group: "Getting Started",
    href: "/docs/get-started",
  },
  {
    slug: "tokens",
    name: "Theme Tokens",
    summary: "Reference for Light/Dark color variables, Tailwind v4 @theme mapping, typography, scrollbars, and Shiki.",
    group: "Getting Started",
    href: "/docs/tokens",
  },
  {
    slug: "shell",
    name: "Shell",
    summary: "Main layout scaffold with slots for navbar, sidebar, main, footer, and theme controls.",
    group: "Layout & Shell",
    href: "/docs/components/shell",
  },
  {
    slug: "navbar",
    name: "Navbar",
    summary: "Sticky top bar with mobile menu button, sidebar toggle, icon/action slots, and theme switcher.",
    group: "Layout & Shell",
    href: "/docs/components/navbar",
  },
  {
    slug: "sidebar",
    name: "Sidebar",
    summary: "Mobile drawer + collapsible desktop rail with support for footer slots.",
    group: "Layout & Shell",
    href: "/docs/components/sidebar",
  },
  {
    slug: "nav",
    name: "Nav",
    summary: "Grouped navigation link list with badges, active markers, and header/footer slots.",
    group: "Layout & Shell",
    href: "/docs/components/nav",
  },
  {
    slug: "section",
    name: "Section",
    summary: "Semantic section wrapper with vertical spacing, dividers, and surface options.",
    group: "Layout & Shell",
    href: "/docs/components/section",
  },
  {
    slug: "header",
    name: "Header",
    summary: "Page or section header with eyebrow, h1–h3 headings, sub-headings, meta, and actions.",
    group: "Layout & Shell",
    href: "/docs/components/header",
  },
  {
    slug: "breadcrumb",
    name: "Breadcrumb",
    summary: "Hierarchical page navigation with chevron SVG or slash separators.",
    group: "Navigation",
    href: "/docs/components/breadcrumb",
  },
  {
    slug: "page-nav",
    name: "PageNav",
    summary: "Previous/Next navigation cards for moving between pages or articles.",
    group: "Navigation",
    href: "/docs/components/page-nav",
  },
  {
    slug: "pagination",
    name: "Pagination",
    summary: "Numbered pagination controls with smart ellipsis, link/event modes, and data summaries.",
    group: "Navigation",
    href: "/docs/components/pagination",
  },
  {
    slug: "toc",
    name: "Toc",
    summary: "Automatic or manual 'On this page' table of contents with active scroll markers.",
    group: "Navigation",
    href: "/docs/components/toc",
  },
  {
    slug: "surface",
    name: "Surface",
    summary: "Bordered card or panel container with light/dark theme token support.",
    group: "Primitives",
    href: "/docs/components/surface",
  },
  {
    slug: "card",
    name: "Card",
    summary: "Structured card with media, header, body, footer slots, and href link modes.",
    group: "Primitives",
    href: "/docs/components/card",
  },
  {
    slug: "badge",
    name: "Badge",
    summary: "Compact status or metadata label with neutral, accent, and subtle variants.",
    group: "Primitives",
    href: "/docs/components/badge",
  },
  {
    slug: "prose-block",
    name: "ProseBlock",
    summary: "Reading text block with support for auto/LTR/RTL direction and serif typography.",
    group: "Primitives",
    href: "/docs/components/prose-block",
  },
  {
    slug: "code",
    name: "Code",
    summary: "Code viewer with Shiki dual-theme syntax highlighting, line numbers, and copy button.",
    group: "Primitives",
    href: "/docs/components/code",
  },
  {
    slug: "avatar",
    name: "Avatar",
    summary: "User profile image with auto-initial fallback, default icon, shapes, and status indicators.",
    group: "Primitives",
    href: "/docs/components/avatar",
  },
  {
    slug: "divider",
    name: "Divider",
    summary: "Horizontal or vertical divider line with solid, dashed, or dotted styles and an optional label.",
    group: "Primitives",
    href: "/docs/components/divider",
  },
  {
    slug: "file",
    name: "File",
    summary: "Attachment or file item with automatic type-based icons, metadata, download link, and action slots.",
    group: "Primitives",
    href: "/docs/components/file",
  },
  {
    slug: "icon",
    name: "Icon",
    summary: "Optional icon wrapper for @lucide/astro (installed separately) or custom inline SVGs.",
    group: "Primitives",
    href: "/docs/components/icon",
  },
  {
    slug: "button",
    name: "Button",
    summary: "Polymorphic action button and link with five style variants, three sizes, and icon slots.",
    group: "Actions & Feedback",
    href: "/docs/components/button",
  },
  {
    slug: "alert",
    name: "Alert",
    summary: "Information/notification banner with four semantic tones, action slots, and a dismiss option.",
    group: "Actions & Feedback",
    href: "/docs/components/alert",
  },
  {
    slug: "empty",
    name: "Empty",
    summary: "Empty state view for lists, tables, or search results with no data.",
    group: "Actions & Feedback",
    href: "/docs/components/empty",
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    summary: "Pulse-animated loading placeholder for text, multiple lines, circles, and cards.",
    group: "Actions & Feedback",
    href: "/docs/components/skeleton",
  },
  {
    slug: "input",
    name: "Input",
    summary: "Form text field with label, required indicator, hint/error messages, and icon slots.",
    group: "Forms & Data",
    href: "/docs/components/input",
  },
  {
    slug: "textarea",
    name: "Textarea",
    summary: "Multi-line text input with label, live character counter, resize control, hint, and error state.",
    group: "Forms & Data",
    href: "/docs/components/textarea",
  },
  {
    slug: "file-input",
    name: "FileInput",
    summary: "File upload input with drag & drop, preview list, item removal, and size validation.",
    group: "Forms & Data",
    href: "/docs/components/file-input",
  },
  {
    slug: "select",
    name: "Select",
    summary: "Accessible custom dropdown with option descriptions, keyboard navigation, and hidden input sync.",
    group: "Forms & Data",
    href: "/docs/components/select",
  },
  {
    slug: "switch",
    name: "Switch",
    summary: "Accessible toggle switch built on role='switch' with label, description, and two sizes.",
    group: "Forms & Data",
    href: "/docs/components/switch",
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    summary: "Custom checkbox with Check/Minus (indeterminate) icons, label, description, and error state.",
    group: "Forms & Data",
    href: "/docs/components/checkbox",
  },
  {
    slug: "table",
    name: "Table",
    summary: "Responsive data table with striped, hoverable, compact, bordered, and caption options.",
    group: "Forms & Data",
    href: "/docs/components/table",
  },
  {
    slug: "chart",
    name: "Chart",
    summary: "Zero-dependency lightweight SVG chart supporting bar, line, area, and donut types with hover readouts.",
    group: "Forms & Data",
    href: "/docs/components/chart",
  },
  {
    slug: "timeline",
    name: "Timeline",
    summary: "Vertical timeline for changelogs, activity history, progress statuses, or roadmaps.",
    group: "Forms & Data",
    href: "/docs/components/timeline",
  },
  {
    slug: "dialog",
    name: "Dialog",
    summary: "Modal built on the native dialog element with backdrop blur, Escape key support, and footer slot.",
    group: "Overlays & Views",
    href: "/docs/components/dialog",
  },
  {
    slug: "tabs",
    name: "Tabs",
    summary: "Accessible interactive tab panel with underline/pill variants and keyboard navigation.",
    group: "Overlays & Views",
    href: "/docs/components/tabs",
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    summary: "Pure-CSS hint shown on hover/focus with four placement directions and an arrow.",
    group: "Overlays & Views",
    href: "/docs/components/tooltip",
  },
  {
    slug: "popover",
    name: "Popover",
    summary: "Click-to-open floating content panel with flexible placement, Escape, and outside-click closing.",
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