import { get, route } from 'remix/routes'

export const routes = route({
  assets: get('/assets/*path'),
  home: '/',
  post: get('/post/:slug'),
  kategori: get('/kategori/:slug'),
  arsip: '/arsip',
  sumberBelajar: '/sumber-belajar',
  ceritaDeveloper: '/cerita-developer',
  cerita: get('/cerita-developer/:slug'),
  tentang: '/tentang',
  kontak: '/kontak',
  feed: '/feed.atom',
  sitemap: '/sitemap.xml',
})
