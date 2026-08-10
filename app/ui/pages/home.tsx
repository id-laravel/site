import type { Handle } from 'remix/ui'

import type { Category, Post } from '../../lib/posts.ts'
import { categoryUrl } from '../../lib/posts.ts'
import { site } from '../../lib/site.ts'
import { ConsultationCta } from '../cta.tsx'
import { PostList } from '../post-card.tsx'
import { Container, SiteLayout } from '../site-layout.tsx'

export function HomePage(handle: Handle<{
  posts: Post[]
  categories: (Category & { count: number })[]
  total: number
}>) {
  return () => {
    let { posts, categories, total } = handle.props

    return (
      <SiteLayout currentPath="/">
        <Container className="py-16 sm:py-24">
          <p className="text-sm/6 font-medium text-red-600 dark:text-red-500">{site.tagline}</p>
          <h1 className="mt-3 max-w-2xl text-3xl/10 font-normal tracking-tight text-balance text-gray-950 dark:text-white">
            Tutorial dan catatan Laravel berbahasa Indonesia.
          </h1>
          <p className="mt-5 max-w-2xl text-base/7 text-gray-600 dark:text-gray-400">
            {total} artikel yang ditulis komunitas sejak {site.since} — dari instalasi pertama,
            Eloquent, hingga trik yang jarang dibahas. Arsipnya kami rawat supaya tetap bisa
            dipelajari siapa saja.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((category) => (
              <a
                key={category.slug}
                href={categoryUrl(category.slug)}
                className="rounded-full px-3 py-0.5 text-sm/6 text-gray-700 outline outline-gray-950/10 hover:bg-gray-950/5 dark:text-gray-300 dark:outline-white/15 dark:hover:bg-white/5"
              >
                {category.name}
                <span className="ml-1.5 text-gray-500">{category.count}</span>
              </a>
            ))}
          </div>
        </Container>

        <Container>
          <div className="flex items-baseline justify-between border-b border-gray-950/5 pb-4 dark:border-white/10">
            <h2 className="text-sm/6 font-semibold text-gray-950 dark:text-white">Artikel terbaru</h2>
            <a
              href="/arsip"
              className="text-sm/6 text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"
            >
              Lihat semua
            </a>
          </div>

          <div className="mt-8">
            <PostList posts={posts} />
          </div>
        </Container>

        <Container className="mt-20">
          <ConsultationCta />
        </Container>
      </SiteLayout>
    )
  }
}
