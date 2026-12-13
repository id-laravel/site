# ID Laravel

Situs [id-laravel.com](https://id-laravel.com) — kumpulan tutorial, tips, dan catatan Laravel
berbahasa Indonesia yang ditulis komunitas sejak 2013.

Repositori ini adalah penulisan ulang situs lama (Jigsaw + Blade + Vue) ke stack modern, dengan
seluruh 42 artikel arsip ikut dimigrasikan.

## Tech Stack

- [Remix](https://remix.run/) v3 (beta) — framework full-stack
- [Tailwind CSS](https://tailwindcss.com/) v4
- [TypeScript](https://www.typescriptlang.org/)
- Node.js >= 24.3.0

Tidak ada basis data. Seluruh konten dibaca dari berkas Markdown saat proses dijalankan.

## Memulai

```bash
npm install
npm run dev      # http://localhost:44200
```

Perintah lain:

```bash
npm run css        # build Tailwind ke public/styles.css
npm run typecheck  # tsc --noEmit
npm start          # mode produksi
npm run build      # situs statis ke dist/ (untuk Cloudflare Pages)
```

> Jalankan `npm run css` setiap kali menambah kelas Tailwind baru — `npm run dev` tidak
> mengawasi CSS.

## Struktur Proyek

```
├── app/
│   ├── actions/controller.tsx   # satu handler per route
│   ├── assets/                  # skrip sisi klien (dialog, TOC, tema)
│   ├── data/posts/              # 42 artikel Markdown + frontmatter
│   ├── lib/
│   │   ├── markdown.ts          # parser Markdown
│   │   ├── posts.ts             # pemuatan artikel, kategori, relasi
│   │   └── site.ts              # metadata situs & navigasi
│   ├── middleware/render.tsx    # streaming SSR
│   ├── styles/                  # sumber Tailwind + tipografi artikel
│   └── ui/                      # komponen & halaman
├── public/uploads/              # gambar artikel hasil migrasi
├── server.ts
└── tsconfig.json
```

## Rute

| Rute | Keterangan |
|---|---|
| `/` | Beranda — artikel terbaru dan daftar kategori |
| `/post/:slug` | Halaman artikel |
| `/kategori/:slug` | Indeks per kategori |
| `/arsip` | Seluruh artikel |
| `/sumber-belajar` | Rujukan belajar pilihan |
| `/cerita-developer` | Rubrik wawancara (belum ada isi) |
| `/tentang`, `/kontak` | Halaman statis |
| `/feed.atom`, `/sitemap.xml` | Feed dan sitemap |

Pola `/post/:slug` sengaja dipertahankan sama persis dengan situs Jigsaw lama, sehingga seluruh
tautan lama dan peringkat pencarian tetap utuh.

## Menulis Artikel

Buat berkas baru di `app/data/posts/<slug>.md`. Nama berkas menjadi URL-nya.

```markdown
---
title: "Judul Artikel"
author: "Nama Penulis"
date: 2026-01-31
categories: [laravel, dasar]
---

Isi artikel. Tidak perlu menulis ulang judul di badan tulisan.
```

`categories` harus memakai slug yang terdaftar di `CATEGORIES` pada `app/lib/posts.ts`.
Bila `description` tidak diisi, ringkasan diambil otomatis dari paragraf pertama.

### Markdown yang didukung

Heading, paragraf, penekanan, tautan, gambar, daftar bertingkat, kutipan, tabel (pipa maupun
HTML), garis pemisah, blok kode berpagar maupun berindentasi (tab atau 4 spasi), `<figure>`
bertakarir, dan sematan video dari host yang diizinkan.

HTML mentah diurai memakai daftar-putih tag lalu diubah menjadi node terstruktur — markup di luar
daftar itu dibuang, sehingga isi artikel tidak bisa menyuntikkan skrip.

### Catatan tentang gambar

28 gambar pada artikel 2013–2015 dulu dihosting di folder publik Dropbox yang dimatikan pada 2017.
Berkasnya sudah tidak ada. Rujukan tersebut ditandai dengan skema `missing://` dan dirender sebagai
kotak bertanda "Gambar tidak lagi tersedia" beserta teks alternatifnya — supaya jelas ada ilustrasi
yang hilang, bukan dihapus diam-diam. Mengganti gambar cukup dengan menyunting `src`-nya.

## Merek Dagang

Laravel dan logo Laravel adalah merek dagang Laravel Holdings Inc.

ID Laravel adalah situs komunitas independen. Situs ini **tidak berafiliasi dengan, tidak
disponsori, dan tidak didukung secara resmi** oleh Laravel Holdings Inc. Untuk dokumentasi
resmi dan pengumuman rilis, rujuklah ke [laravel.com](https://laravel.com).

Penggunaan nama Laravel di situs ini dibatasi pada hal yang diizinkan
[kebijakan merek dagang mereka](https://laravel.com/legal/trademark): menyebut Laravel dalam
artikel dan dokumentasi, serta menyatakan bahwa sesuatu dibangun di atas Laravel. Logo Laravel
tidak dipakai di mana pun — logomark situs ini adalah monogram "ID" milik sendiri.

Kebijakan tersebut juga meminta agar "Laravel" tidak menjadi kata pertama pada nama proyek;
karena itu nama situs tetap "ID Laravel", bukan sebaliknya.

Situs ini tidak menawarkan produk atau jasa apa pun. Isinya murni berbagi pengetahuan, dan
seluruh ajakan yang ada mengarah pada kontribusi tulisan — bukan transaksi. Pembatasan
"commercial use" pada kebijakan tersebut karenanya tidak berlaku selama sifat situs ini tidak
berubah.

> **Perlu ditindaklanjuti pemilik situs.** Kebijakan yang sama mengatur bahwa **nama domain yang
> memuat "Laravel"** memerlukan izin tertulis, dan `id-laravel.com` termasuk di dalamnya.
> Perubahan di repositori ini tidak menyelesaikannya — ajukan permohonan lisensi melalui
> laravel.com/legal/trademark atau legal@laravel.com. Catatan ini bukan nasihat hukum.
>
> Bila kelak situs ini kembali menawarkan jasa, pembatasan penggunaan komersial ikut berlaku dan
> perlu izin tersendiri.

## Lisensi

Konten artikel milik masing-masing penulis.
