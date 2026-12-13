/**
 * Prerender the site to static files in `dist/` for Cloudflare Pages.
 *
 * 1. Start the production server on a local port.
 * 2. Fetch every page (home, posts, categories, static pages) and write it as
 *    `<path>/index.html`, which Pages serves at the trailing-slash URL.
 * 3. Follow every `/assets/*` module the HTML references and export it.
 * 4. Copy `public/`, then emit the feed, sitemap, robots.txt, `_redirects`,
 *    `_headers` and a 404 page.
 */
import { spawn } from 'node:child_process'
import * as fs from 'node:fs'
import * as path from 'node:path'

import { getCategoriesWithCounts, getPosts } from '../app/lib/posts.ts'
import { site } from '../app/lib/site.ts'

const root = path.dirname(import.meta.dirname)
const distDir = path.join(root, 'dist')
const port = 44299
const base = `http://localhost:${port}`

function writeFile(rel: string, body: Buffer | string) {
  const abs = path.join(distDir, rel)
  fs.mkdirSync(path.dirname(abs), { recursive: true })
  fs.writeFileSync(abs, body)
}

async function fetchOk(url: string): Promise<Response> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${res.status} for ${url}`)
  return res
}

async function waitForServer(): Promise<void> {
  for (let i = 0; i < 150; i++) {
    try {
      const res = await fetch(`${base}/`, { redirect: 'manual' })
      if (res.status < 500) return
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 200))
  }
  throw new Error('Server did not start in time')
}

async function main() {
  const [posts, categories] = await Promise.all([getPosts(), getCategoriesWithCounts()])

  const routes = [
    '/',
    '/sumber-belajar',
    '/cerita-developer',
    '/tentang',
    '/kontak',
    ...categories.map((category) => `/kategori/${category.slug}`),
    ...posts.map((post) => `/post/${post.slug}`),
  ]

  fs.rmSync(distDir, { recursive: true, force: true })
  fs.mkdirSync(distDir, { recursive: true })

  const server = spawn('node', ['--import', 'remix/node-tsx', 'server.ts'], {
    cwd: root,
    env: { ...process.env, NODE_ENV: 'production', PORT: String(port) },
    stdio: ['ignore', 'ignore', 'inherit'],
  })

  try {
    await waitForServer()

    const assetUrls = new Set<string>()

    for (const route of routes) {
      const html = await (await fetchOk(`${base}${route}`)).text()
      writeFile(route === '/' ? 'index.html' : `${route}/index.html`, html)
      for (const match of html.matchAll(/["'](\/assets\/[^"']+)["']/g)) assetUrls.add(match[1]!)
    }

    // The HTML names only the entry module; follow static and dynamic imports.
    const queue = [...assetUrls]
    while (queue.length > 0) {
      const assetUrl = queue.shift() as string
      const res = await fetchOk(`${base}${assetUrl}`)
      const body = Buffer.from(await res.arrayBuffer())
      writeFile(decodeURIComponent(assetUrl), body)
      if (decodeURIComponent(assetUrl) !== assetUrl) writeFile(assetUrl, body)

      if (/\.(m?js|tsx?)$/.test(assetUrl)) {
        for (const match of body
          .toString('utf8')
          .matchAll(/(?:from|import)\s*\(?\s*["'](\/assets\/[^"']+)["']/g)) {
          if (!assetUrls.has(match[1]!)) {
            assetUrls.add(match[1]!)
            queue.push(match[1]!)
          }
        }
      }
    }

    fs.cpSync(path.join(root, 'public'), distDir, { recursive: true })

    writeFile('feed.atom', await (await fetchOk(`${base}/feed.atom`)).text())
    writeFile('sitemap.xml', await (await fetchOk(`${base}/sitemap.xml`)).text())
    writeFile(
      'robots.txt',
      ['User-agent: *', 'Allow: /', '', `Sitemap: ${site.url}/sitemap.xml`, ''].join('\n'),
    )

    // Old Jigsaw URLs (from the live sitemap) and the archive page that folded
    // into the home page. Keep these so inbound links and rankings carry over.
    writeFile(
      '_redirects',
      [
        '/arsip / 301',
        '/arsip/ / 301',
        '/about /tentang/ 301',
        '/about/ /tentang/ 301',
        '/contact /kontak/ 301',
        '/contact/ /kontak/ 301',
        '/blog/feed.atom /feed.atom 301',
        '/post/categories/* / 301',
        '',
      ].join('\n'),
    )

    // Modules keep their source extension (.ts); Pages would serve those as
    // video/mp2t and browsers refuse to run a module with that type.
    writeFile(
      '_headers',
      [
        '/assets/*.ts',
        '  Content-Type: text/javascript; charset=utf-8',
        '/assets/*.tsx',
        '  Content-Type: text/javascript; charset=utf-8',
        '/feed.atom',
        '  Content-Type: application/atom+xml; charset=utf-8',
        '/fonts/*',
        '  Cache-Control: public, max-age=31536000, immutable',
        '',
      ].join('\n'),
    )

    writeFile(
      '404.html',
      '<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
        '<title>Halaman tidak ditemukan — ID Laravel</title><link rel="stylesheet" href="/styles.css">' +
        '<body class="bg-gray-50 text-gray-950"><main class="mx-auto max-w-5xl px-6 py-24">' +
        '<p class="font-mono text-xs text-gray-600">404</p>' +
        '<h1 class="mt-3 text-3xl font-semibold tracking-tight">Catatan ini tidak ada di sini.</h1>' +
        '<p class="mt-4 max-w-xl text-lg/7 text-gray-700">Alamatnya mungkin salah ketik, atau artikelnya sudah dipindah. ' +
        'Coba cari lewat <a class="font-semibold underline underline-offset-4" href="/">daftar semua catatan</a>.</p>' +
        '</main></body></html>',
    )

    console.log(`Prerendered ${routes.length} pages + ${assetUrls.size} assets into dist/`)
  } finally {
    server.kill('SIGTERM')
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
