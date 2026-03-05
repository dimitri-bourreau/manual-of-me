# Manual of Me

A free, open-source and vibe-coded tool to create and share your professional "Manual of Me" — a personal document that helps colleagues understand how to work best with you.

**No account, no tracking, no cookies. All data stays in your browser.**

![Manual of Me](docs/manual-of-me.png)

## Features

- **8 sections** — Identity, Communication, Work Style, Feedback, Values, Strengths, About Me, Working Together
- **Shareable link** — Your entire manual is encoded in the URL (compressed with lz-string)
- **Export as PNG** — Download a high-resolution image of your manual
- **8 pastel palettes** — Lavender, Mint, Peach, Sky, Rose, Sand, Slate, Sage
- **Dark / Light / System theme** — Automatic detection with manual override
- **French & English** — Auto-detected from browser language
- **Photo upload** — Add your photo (stored in session only, not in the shared link)
- **Fully responsive** — Side-by-side on desktop, tabs on mobile
- **Privacy-first** — No backend, no database, no analytics, no cookies

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router, TypeScript)
- [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- [nuqs](https://nuqs.dev/) — URL state management
- [next-intl](https://next-intl.dev/) — Internationalization (FR/EN)
- [next-themes](https://github.com/pacocoursey/next-themes) — Dark/Light mode
- [Framer Motion](https://www.framer.com/motion/) — Subtle animations
- [html-to-image](https://github.com/hugocxl/react-to-image) — PNG export
- [lz-string](https://github.com/pieroxy/lz-string) — URL compression

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/[locale]/          # Pages (main SPA, legal pages)
├── components/
│   ├── editor/            # Form sections (Identity, Communication, etc.)
│   ├── preview/           # Live preview & manual card rendering
│   ├── export/            # Download & share buttons
│   ├── layout/            # Header, footer
│   └── common/            # Theme toggle, language toggle, debounced inputs
├── features/
│   ├── manual/            # Types, constants, nuqs parsers, state hook
│   ├── theme/             # Palette definitions, theme hook
│   ├── i18n/              # Routing, config, navigation
│   ├── export/            # Image export & share link hooks
│   └── legal/             # Author info & links
└── messages/              # en.json, fr.json
```

## Author

Made by [Dimitri Bourreau](https://dimitribourreau.dev)

- [LinkedIn](https://www.linkedin.com/in/dimitribourreau)
- [GitHub](https://github.com/dimitribourreau)

## License

MIT
