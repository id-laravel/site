export const site = {
  name: 'ID Laravel',
  tagline: 'Belajar Laravel Ala Indonesia',
  description:
    'Kumpulan tutorial, tips, dan catatan Laravel berbahasa Indonesia — ditulis oleh praktisi, untuk praktisi.',
  url: 'https://id-laravel.com',
  locale: 'id',
  email: 'id.laravel@gmail.com',
  github: 'https://github.com/id-laravel',
  since: 2013,
} as const

export const navigation: { label: string; href: string }[] = [
  { label: 'Artikel', href: '/arsip' },
  { label: 'Sumber Belajar', href: '/sumber-belajar' },
  { label: 'Cerita Developer', href: '/cerita-developer' },
  { label: 'Tentang', href: '/tentang' },
]
