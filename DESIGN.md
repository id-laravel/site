# DESIGN.md — ID Laravel

Arah: **Buku catatan**. Situs ini dibaca seperti buku catatan teknis yang dirawat bertahun-tahun: daftar tulisan lebih penting daripada slogan, dan umur tulisan selalu terlihat.

## Pembaca dan tugas
- Developer Indonesia yang mencari jawaban Laravel/PHP dalam bahasa sendiri, sering dari mesin pencari, sering di ponsel.
- Tugas utama: menemukan satu catatan (cari judul, kategori, tahun) dan membacanya dengan yakin soal versi Laravel yang dipakai penulis.

## Struktur
- `/` adalah indeks lengkap 42 catatan, dikelompokkan per tahun (terbaru di atas). Tanpa hero atau slogan. Satu baris = tanggal (mono), judul (serif), kategori + penanda era Laravel (L4..L10).
- Filter: kotak cari (progressive enhancement; tanpa JavaScript daftar tetap lengkap) dan chip kategori berupa tautan sungguhan ke `/kategori/<slug>/`.
- Artikel: satu kolom ±42rem, meta satu baris, catatan umur ("Saat itu Laravel N adalah versi terbaru..."), daftar isi sticky di layar lebar, catatan lebih lama/baru, terkait, ajakan berkontribusi.
- `/arsip` dilipat ke `/` (301 lewat `_redirects`).

## Tipografi
- Newsreader (variabel, serif) untuk judul dan isi; isi artikel 19px/1.75.
- JetBrains Mono untuk meta: tanggal, kategori, penanda era, chip.
- Keduanya OFL, di-host sendiri di `public/fonts` (tanpa CDN).

## Warna
- Kertas hangat `gray-50 #f6f2e8`, tinta `gray-950 #16150f`; skala `gray-*` Tailwind di-tint ulang di `app/styles/tailwind.css`, jadi semua kelas lama ikut.
- Satu aksen: **stabilo** `--hl` (`#e4ee5e` terang, `#5d6a18` gelap). Hanya sebagai latar di belakang tinta (tautan, chip aktif, hover, penanda nav aktif); tidak pernah warna teks.
- Dark mode: kanvas tinta, mengikuti preferensi sistem, bisa diganti manual (disimpan di localStorage, diterapkan sebelum paint).
- Tidak memakai merah/logo Laravel. Logo situs = monogram "ID". Disclaimer merek dagang di footer tetap (`trademark` di `app/lib/site.ts`).

## Bentuk dan gerak
- Sudut siku, garis tipis, tanpa bayangan dan kartu. Garis tinta tegas hanya untuk header, kotak cari, footer, dan blok ajakan berkontribusi.
- Gerak hanya satu: stabilo menyapu judul/tautan saat hover/fokus (180ms), mati pada `prefers-reduced-motion`.
- Target sentuh >= 44px di ponsel (baris indeks, chip, tombol).

## Era Laravel
`laravelEra(date)` di `app/lib/posts.ts`: Laravel 4 sebelum 2015-02-04; 5 sampai 2019-09-02; 6, 7, 8, 9, 10 mulai dari rilis pertama masing-masing. Ini perkiraan versi terbaru pada tanggal tulis, bukan versi yang disebut artikel. Batas L4/L5 dan L5/L6 berasal dari ingatan (**asumsi**), L6+ dari rilis GitHub laravel/framework.

## Statis untuk Cloudflare Pages (gratis)
- `npm run build` = Tailwind + `scripts/prerender.ts`: menyalakan server produksi lokal, menyimpan setiap halaman sebagai `dist/<path>/index.html`, mengunduh `/assets/*` (modul `.ts` disajikan sebagai `text/javascript` lewat `_headers`), menyalin `public/`, lalu membuat feed, sitemap, `robots.txt`, `_redirects`, `404.html`.
- Setelan Pages: build command `npm run build`, output `dist`, env `NODE_VERSION=24` (package ini mensyaratkan Node >= 24.3.0).
- Batas gratis yang relevan: 20.000 berkas/situs, 25 MiB/berkas, 1 build bersamaan. Saat ini 187 berkas, 5,8 MB.
- URL memakai garis miring akhir (`/post/<slug>/`), sama dengan situs lama, jadi tautan lama dan SEO tidak berubah.
