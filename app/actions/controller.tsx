import { createController } from 'remix/router'

import { assetServer } from '../assets.ts'
import { getHeadings } from '../lib/markdown.ts'
import {
  getAuthors,
  getCategoriesWithCounts,
  getCategory,
  getPost,
  getPosts,
  getPostsByCategory,
  getRelatedPosts,
  postUrl,
  categoryUrl,
} from '../lib/posts.ts'
import { site } from '../lib/site.ts'
import { routes } from '../routes.ts'
import { Document } from '../ui/document.tsx'
import { CeritaDeveloperPage } from '../ui/pages/cerita-developer.tsx'
import { HomePage } from '../ui/pages/home.tsx'
import { KategoriPage } from '../ui/pages/kategori.tsx'
import { KontakPage } from '../ui/pages/kontak.tsx'
import { PostPage } from '../ui/pages/post.tsx'
import { SumberBelajarPage } from '../ui/pages/sumber-belajar.tsx'
import { TentangPage } from '../ui/pages/tentang.tsx'

export default createController(routes, {
  actions: {
    async assets(context) {
      return (
        (await assetServer.fetch(context.request)) ?? new Response('Not Found', { status: 404 })
      )
    },

    async home(context) {
      let [posts, categories] = await Promise.all([getPosts(), getCategoriesWithCounts()])

      return context.render(
        <Document
          title={`${site.name} — ${site.tagline}`}
          description={site.description}
          canonical={`${site.url}/`}
        >
          <HomePage posts={posts} categories={categories} />
        </Document>,
      )
    },

    // The index now lives at the home page.
    arsip() {
      return Response.redirect(`${site.url}/`, 301)
    },

    async post(context) {
      let entry = await getPost(context.params.slug)
      if (!entry) return notFound()

      let related = await getRelatedPosts(entry.post)

      return context.render(
        <Document
          title={`${entry.post.title} — ${site.name}`}
          description={entry.post.excerpt}
          canonical={`${site.url}${postUrl(entry.post.slug)}`}
          type="article"
        >
          <PostPage
            post={entry.post}
            content={entry.content}
            headings={getHeadings(entry.content)}
            previous={entry.previous}
            next={entry.next}
            related={related}
          />
        </Document>,
      )
    },

    async kategori(context) {
      let category = getCategory(context.params.slug)
      if (!category) return notFound()

      let posts = await getPostsByCategory(category.slug)
      if (posts.length === 0) return notFound()

      let [categories, everything] = await Promise.all([getCategoriesWithCounts(), getPosts()])

      return context.render(
        <Document
          title={`${category.name} — ${site.name}`}
          description={category.description}
          canonical={`${site.url}${categoryUrl(category.slug)}`}
        >
          <KategoriPage
            category={category}
            posts={posts}
            categories={categories}
            total={everything.length}
          />
        </Document>,
      )
    },

    async tentang(context) {
      let [authors, posts] = await Promise.all([getAuthors(), getPosts()])

      return context.render(
        <Document
          title={`Tentang — ${site.name}`}
          description={`Sejarah dan kontributor di balik ${site.name}.`}
          canonical={`${site.url}/tentang/`}
        >
          <TentangPage authors={authors} total={posts.length} />
        </Document>,
      )
    },

    kontak(context) {
      return context.render(
        <Document
          title={`Kontak & kontribusi — ${site.name}`}
          description="Cara mengirim tulisan, mengoreksi artikel, dan menghubungi pengelola situs."
          canonical={`${site.url}/kontak/`}
        >
          <KontakPage />
        </Document>,
      )
    },

    sumberBelajar(context) {
      return context.render(
        <Document
          title={`Sumber belajar — ${site.name}`}
          description="Rujukan pilihan untuk belajar Laravel dan PHP."
          canonical={`${site.url}/sumber-belajar/`}
        >
          <SumberBelajarPage />
        </Document>,
      )
    },

    ceritaDeveloper(context) {
      return context.render(
        <Document
          title={`Cerita developer — ${site.name}`}
          description="Wawancara dengan developer Indonesia yang membangun dengan Laravel."
          canonical={`${site.url}/cerita-developer/`}
        >
          <CeritaDeveloperPage />
        </Document>,
      )
    },

    cerita() {
      // No interviews have been published yet.
      return notFound()
    },

    async feed() {
      let posts = await getPosts()
      let updated = new Date().toISOString()

      let entries = posts
        .slice(0, 20)
        .map((post) => {
          let url = `${site.url}${postUrl(post.slug)}`
          return [
            '  <entry>',
            `    <title>${escapeXml(post.title)}</title>`,
            `    <link href="${url}"/>`,
            `    <id>${url}</id>`,
            `    <updated>${new Date(`${post.date}T00:00:00Z`).toISOString()}</updated>`,
            `    <author><name>${escapeXml(post.author)}</name></author>`,
            `    <summary>${escapeXml(post.excerpt)}</summary>`,
            '  </entry>',
          ].join('\n')
        })
        .join('\n')

      let body = [
        '<?xml version="1.0" encoding="utf-8"?>',
        '<feed xmlns="http://www.w3.org/2005/Atom">',
        `  <title>${escapeXml(site.name)}</title>`,
        `  <subtitle>${escapeXml(site.tagline)}</subtitle>`,
        `  <link href="${site.url}/"/>`,
        `  <link rel="self" href="${site.url}/feed.atom"/>`,
        `  <id>${site.url}/</id>`,
        `  <updated>${updated}</updated>`,
        entries,
        '</feed>',
      ].join('\n')

      return new Response(body, {
        headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' },
      })
    },

    async sitemap() {
      let [posts, categories] = await Promise.all([getPosts(), getCategoriesWithCounts()])

      let urls = [
        '/',
        '/sumber-belajar/',
        '/cerita-developer/',
        '/tentang/',
        '/kontak/',
        ...categories.map((category) => categoryUrl(category.slug)),
        ...posts.map((post) => postUrl(post.slug)),
      ]

      let body = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls.map((url) => `  <url><loc>${site.url}${url}</loc></url>`),
        '</urlset>',
      ].join('\n')

      return new Response(body, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      })
    },
  },
})

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function notFound(): Response {
  return new Response('Halaman tidak ditemukan', {
    status: 404,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
