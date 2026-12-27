# @asvia/ui-astro

[![npm version](https://img.shields.io/npm/v/@asvia/ui-astro.svg)](https://www.npmjs.com/package/@asvia/ui-astro)
[![license](https://img.shields.io/npm/l/@asvia/ui-astro.svg)](./LICENSE)
![Astro 5](https://img.shields.io/badge/Astro-5-FF5D01)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8)

A collection of **36 lightweight, modular, and accessible Astro 5 & Tailwind CSS v4 UI components** ready for any web application—from dashboards and documentation sites to content portals and landing pages.

Designed to be brand-agnostic (free from any auth service or rigid data schema) with **zero client-side JS framework runtime**.

![@asvia/ui-astro Light & Dark Showcase](https://raw.githubusercontent.com/alvipan/ui-astro/main/playground/public/preview.png)

## Key Features

- **Single Barrel Export** — Import all components and TypeScript types from `@asvia/ui-astro`, and theme stylesheets from `@asvia/ui-astro/styles/tokens.css`.
- **Slot-Based Composition** — Independent structural components (`Shell`, `Navbar`, `Sidebar`, `Nav`, `Section`, `Header`, and `Card`) make it easy to reassemble layouts as needed.
- **Light & Dark Theme + Anti-FOUC** — Powered by CSS custom properties (`--ui-*`) and Tailwind `dark:*` variants (supporting both `.dark` and `[data-theme="dark"]`) with `localStorage` persistence (`ui-astro-theme`).
- **Built-in Syntax Highlighting** — The `Code` component integrates Shiki dual-theme highlighting (`github-light` & `github-dark-dimmed`) via `astro:components`, unselectable CSS line numbers, and a copy button.
- **Optional Icons (Zero Lock-in)** — Core components use built-in inline SVGs with no external dependencies. `@lucide/astro` is completely optional (install separately in consumer projects if desired).
- **Modern Scrollbars & RTL Support** — Theme-adaptive thin scrollbars and `auto`, `ltr`, `rtl` text direction support in `ProseBlock`.
- **Accessible by Default** — Connected labels, ARIA attributes, clear focus rings, `Escape` key handling for dialogs/popovers/drawers, and full keyboard navigation for `Tabs` and `Select`.

## Requirements

- `astro`: `^5.0.0`
- `tailwindcss`: `^4.0.0`

## Installation

```bash
# pnpm (recommended)
pnpm add @asvia/ui-astro

# npm
npm install @asvia/ui-astro

# yarn
yarn add @asvia/ui-astro
```

## Quick Start

Import the token stylesheet once in your root layout, then import the components you need from `@asvia/ui-astro`. Add the `ui-body` class to `<body>`.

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
      { label: "Overview", href: "/", active: true },
      { label: "Docs", href: "/docs", badge: "New" },
    ],
  },
];
---

<!doctype html>
<html lang="en" class="dark" data-theme="dark">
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
      <Header title="Welcome" subtitle="Ready to use in Astro 5 + Tailwind v4 projects." />
      <Surface>Main application content.</Surface>
      <Fragment slot="footer">
        <span>MyApp</span>
        <span>Built with @asvia/ui-astro</span>
      </Fragment>
    </Shell>
  </body>
</html>
```

## Theme Token Customization

All components read six main color variables from `@asvia/ui-astro/styles/tokens.css`. Override these values after importing `tokens.css` to match your application's visual palette:

| CSS Variable | Tailwind Utility | Light | Dark | Purpose |
| --- | --- | --- | --- | --- |
| `--ui-bg` | `bg-bg` / `text-bg` | `#fcfaf5` | `#0f1110` | Page background & contrast text on accent |
| `--ui-surface` | `bg-surface` | `#ffffff` | `#171a19` | Cards, sidebars, modals, tables surface |
| `--ui-ink` | `text-ink` / `bg-ink` | `#1c1917` | `#f5f5f4` | Primary text & tooltip background |
| `--ui-muted` | `text-muted` | `#57534e` | `#a8a29e` | Secondary text, labels, placeholders |
| `--ui-accent` | `text-accent` / `bg-accent` | `#0f766e` | `#2dd4bf` | Main highlight color, primary buttons, focus |
| `--ui-border` | `border-border` | `#e7e5e4` | `#292524` | Borders for cards, inputs, tables, dividers |

Additional tokens available: `--ui-scrollbar-thumb`, `--ui-scrollbar-thumb-hover`, `--font-sans` (`Plus Jakarta Sans`), and `--font-serif` (`Amiri`, `Georgia`). See full documentation at `/docs/tokens` in the `playground`.

```css
/* src/styles/theme.css — import after @asvia/ui-astro/styles/tokens.css */
:root {
  --ui-accent: #2563eb;
}

.dark,
[data-theme="dark"] {
  --ui-accent: #60a5fa;
}
```

## Optional Icons (`@lucide/astro`)

`@asvia/ui-astro` **does not require** `@lucide/astro`. All built-in component icons use inline SVG.

If you want to use Lucide icons in your app, install `@lucide/astro` separately in your project:

```bash
pnpm add @lucide/astro
```

Then pass icons through the `Icon` component (or pass a custom inline `<svg>` via the default slot without installing Lucide):

```astro
---
import Search from "@lucide/astro/icons/search";
import { Icon } from "@asvia/ui-astro";
---

<!-- With @lucide/astro (optional) -->
<Icon icon={Search} size="sm" class="text-accent" />

<!-- Without @lucide/astro (inline SVG) -->
<Icon size="sm">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <circle cx="12" cy="12" r="9" />
  </svg>
</Icon>
```

## Component List (36)

| Category | Components |
| --- | --- |
| **Layout & Shell** | `Shell`, `Navbar`, `Sidebar`, `Nav`, `Section`, `Header` |
| **Navigation** | `Breadcrumb`, `PageNav`, `Pagination`, `Toc` |
| **Primitives** | `Surface`, `Card`, `Badge`, `ProseBlock`, `Code`, `Avatar`, `Divider`, `File`, `Icon` |
| **Actions & Feedback** | `Button`, `Alert`, `Empty`, `Skeleton` |
| **Forms & Data** | `Input`, `Textarea`, `FileInput`, `Select`, `Switch`, `Checkbox`, `Table`, `Chart`, `Timeline` |
| **Overlays & Views** | `Dialog`, `Tabs`, `Tooltip`, `Popover` |

### `Table` Note

To avoid `@astrojs/compiler` 2.x parser issues when rendering multiple `<Table>` components on a single page, use the named `head`, `body`, and `foot` slots:

```astro
<Table caption="User List">
  <Fragment slot="head">
    <tr>
      <th>Name</th>
      <th>Role</th>
    </tr>
  </Fragment>
  <Fragment slot="body">
    <tr>
      <td>Jane Doe</td>
      <td>Designer</td>
    </tr>
  </Fragment>
</Table>
```

## Exported TypeScript Types

`AlignMode`, `TextSegment`, `TranslationsByLang`, `EntryType`, `NavItem`, `NavGroup`, `TabItem`, `BreadcrumbItem`, `PageNavLink`, `SelectOption`, `TimelineItem`, `TocItem`, `ChartDatum`.

## Local Development (Repository)

Packages published to npmjs only include `src/`, `package.json`, `README.md`, and `LICENSE` (governed by `"files": ["src"]` and `.npmignore`). The `playground/` directory is private and **not published to npmjs**.

```text
ui-astro/
├── package.json              # Main @asvia/ui-astro package (zero runtime dependencies)
├── .npmignore                # Excludes playground/ & dev files from npm
├── pnpm-workspace.yaml
├── src/
│   ├── index.ts              # Barrel export for public components & types
│   ├── components/           # 36 .astro components + index.ts
│   └── styles/
│       └── tokens.css        # Light/Dark color tokens, @theme, scrollbars, Shiki
└── playground/               # Landing page & catalog docs (not published to npm)
    ├── package.json          # @lucide/astro is only installed here
    ├── public/
    │   ├── favicon.png       # Favicon & brand logo
    │   └── og-image.png      # Open Graph / social media preview image
    └── src/
        ├── components/
        │   └── SeoHead.astro # SEO meta tags, favicon, Open Graph & Twitter Card
        ├── layouts/DocsLayout.astro
        ├── lib/docs-nav.ts
        └── pages/
            ├── index.astro   # Showcase landing page
            └── docs/
                ├── introduction.astro
                ├── get-started.astro
                ├── tokens.astro
                └── components/*.astro
```

```bash
# Install workspace dependencies
pnpm install

# Start the documentation site (playground) in development mode
pnpm dev

# Run type checking & Astro diagnostics (root & playground)
pnpm typecheck
pnpm --filter playground exec astro check

# Build the documentation site for production into playground/dist/
pnpm build
```

Local documentation routes after running `pnpm dev`:

- `/` — Landing page & interactive live showcase
- `/docs/introduction` — Architecture overview & component categories
- `/docs/get-started` — Installation & Tailwind v4 configuration guide
- `/docs/tokens` — Complete reference for theme tokens, typography, scrollbars, and Shiki
- `/docs/components/<name>` — Documentation page for each component

## Contributing

Contributions, bug reports, and component suggestions are always welcome! Feel free to open an issue or start a discussion in GitHub Discussions if you have ideas, questions, or showcase projects built with `@asvia/ui-astro`.

## License

[MIT](./LICENSE) © 2026 Asvia