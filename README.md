# Compass

Platform pembelajaran berbasis web yang menyediakan materi pelajaran, wawancara (interviews), dan berbagai sumber belajar (resources).

## Tech Stack

- [Remix](https://remix.run/) v3 (beta) — Framework full-stack React
- [Tailwind CSS](https://tailwindcss.com/) v4 — Utility-first CSS
- [TypeScript](https://www.typescriptlang.org/) — Type-safe JavaScript
- Node.js >= 24.3.0

## Fitur

- 📖 Pelajaran (lessons) dengan dukungan Markdown dan video
- 🎙️ Halaman wawancara (interviews)
- 📚 Halaman sumber belajar (resources)
- 🔐 Autentikasi dengan OTP

## Memulai

### Prasyarat

- Node.js >= 24.3.0

### Instalasi

```bash
npm install
```

### Development

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:44200`.

### Build CSS

```bash
npm run css
```

### Type Check

```bash
npm run typecheck
```

### Production

```bash
npm start
```

## Struktur Proyek

```
├── app/
│   ├── actions/       # Server actions (controller)
│   ├── assets/        # Client-side asset entries
│   ├── data/          # Data/content files
│   ├── lib/           # Utility & helper modules
│   ├── middleware/    # Server middleware (render)
│   ├── styles/        # Tailwind CSS source
│   └── ui/            # React components & pages
├── public/            # Static files
├── server.ts          # HTTP server entry point
├── package.json
└── tsconfig.json
```

## Lisensi

Private project.
