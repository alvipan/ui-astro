# @asvia/ui-astro

[![npm version](https://shields.io)](https://www.npmjs.com/package/@asvia/ui-astro)
[![license](https://shields.io)](./LICENSE)
![Astro 5+](https://shields.io)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8)

A collection of **36 lightweight, modular, and accessible Astro & Tailwind CSS v4 UI components** designed for dashboards, documentation portals, and web apps with **zero client-side JS framework runtime**.

Explore the live showcase and interactive docs at **[ui-astro.asvia.my.id](https://asvia.my.id)**.

![@asvia/ui-astro Light & Dark Showcase](https://raw.githubusercontent.com/alvipan/ui-astro/main/playground/public/preview.png)

## Key Features

- **Single Barrel Export** — Import components and TypeScript types directly from `@asvia/ui-astro`, and base design tokens from `@asvia/ui-astro/styles/tokens.css`.
- **Slot-Based Composition** — Modular structural primitives (`Shell`, `Navbar`, `Sidebar`, `Nav`, `Section`, `Header`, and `Card`) for flexible page layouts.
- **Light & Dark Mode + Anti-FOUC** — CSS custom properties (`--ui-*`) paired with Tailwind `dark:*` variants (`.dark` and `[data-theme="dark"]`) and `localStorage` persistence (`ui-astro-theme`).
- **Shiki Dual-Theme Code Blocks** — Built-in syntax highlighting (`github-light` & `github-dark-dimmed`) via `astro:components` with unselectable line numbers and one-click copy.
- **Zero Lock-in & Optional Icons** — Uses clean inline SVGs by default; `@lucide/astro` is completely optional and can be installed separately when needed.
- **Accessible & RTL-Ready** — Keyboard navigation, ARIA states, `Escape` key dismissal, custom scrollbars, and `auto`/`ltr`/`rtl` text direction in `ProseBlock`.

## Requirements

- `astro`: `>=5.0.0` (tested on Astro 5 & Astro 7)
- `tailwindcss`: `^4.0.0`

## Installation

```bash
# pnpm
pnpm add @asvia/ui-astro

# npm
npm install @asvia/ui-astro

# yarn
yarn add @asvia/ui-astro
```

## Quick Start

Import the token stylesheet once in your root layout, apply `ui-body` to `<body>`, and compose your layout:

```astro
---
import "@asvia/ui-astro/styles/tokens.css";
import { Header, Nav, Navbar, Shell, Sidebar, Surface, type NavGroup } from "@asvia/ui-astro";

const navGroups: NavGroup[] = [
  {
    title: "Menu",
    items: [{ label: "Dashboard", href: "/", active: true }],
  },
];
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Asvia App</title>
    <script is:inline>
      (() => {
        try {
          const saved = localStorage.getItem("ui-astro-theme");
          const dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
          document.documentElement.classList.toggle("dark", dark);
          document.documentElement.dataset.theme = dark ? "dark" : "light";
        } catch {}
      })();
    </script>
  </head>
  <body class="ui-body antialiased">
    <Shell>
      <Navbar slot="navbar" brandName="Asvia" />
      <Sidebar slot="sidebar"><Nav groups={navGroups} /></Sidebar>
      <Header title="Welcome" subtitle="Built with @asvia/ui-astro." />
      <Surface>Main application content.</Surface>
    </Shell>
  </body>
</html>
```

## Theme Token Customization

Override the six core CSS custom properties after importing `@asvia/ui-astro/styles/tokens.css` to adapt the palette to your brand:

- **`--ui-bg`** (`bg-bg` / `text-bg`): Page background (`#fcfaf5` light / `#0f1110` dark)
- **`--ui-surface`** (`bg-surface`): Elevated cards, sidebars, modals, and tables (`#ffffff` light / `#171a19` dark)
- **`--ui-ink`** (`text-ink` / `bg-ink`): Primary foreground text (`#1c1917` light / `#f5f5f4` dark)
- **`--ui-muted`** (`text-muted`): Secondary labels and captions (`#57534e` light / `#a8a29e` dark)
- **`--ui-accent`** (`text-accent` / `bg-accent`): Primary interactive highlight (`#0f766e` light / `#2dd4bf` dark)
- **`--ui-border`** (`border-border`): Dividers and component borders (`#e7e5e4` light / `#292524` dark)

```css
/* src/styles/theme.css */
:root {
  --ui-accent: #2563eb;
}

.dark,
[data-theme="dark"] {
  --ui-accent: #60a5fa;
}
```

## Component Catalog (36)

1. **Layout & Shell (6):** `Shell`, `Navbar`, `Sidebar`, `Nav`, `Section`, `Header`
2. **Navigation (4):** `Breadcrumb`, `PageNav`, `Pagination`, `Toc`
3. **Primitives (9):** `Surface`, `Card`, `Badge`, `ProseBlock`, `Code`, `Avatar`, `Divider`, `File`, `Icon`
4. **Actions & Feedback (4):** `Button`, `Alert`, `Empty`, `Skeleton`
5. **Forms & Data (9):** `Input`, `Textarea`, `FileInput`, `Select`, `Switch`, `Checkbox`, `Table`, `Chart`, `Timeline`
6. **Overlays & Views (4):** `Dialog`, `Tabs`, `Tooltip`, `Popover`

*(Tip: When rendering multiple `<Table>` components on the same page, pass rows via the named `head`, `body`, and `foot` slots).*

## Local Development

```bash
pnpm install     # Install workspace dependencies
pnpm dev         # Run documentation site (playground)
pnpm typecheck   # Run astro check diagnostics
pnpm build       # Build documentation site to playground/dist/
```

## License

[MIT](./LICENSE) © 2026 Asvia
