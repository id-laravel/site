import type { Handle } from 'remix/ui'

import type { Category, Post } from '../../lib/posts.ts'
import { IndexFilters, PostIndex } from '../post-index.tsx'
import { Container, SiteLayout } from '../site-layout.tsx'

export function KategoriPage(handle: Handle<{
  category: Category
  posts: Post[]
  categories: (Category & { count: number })[]
  total: number
}>) {
  return () => {
    let { category, posts, categories, total } = handle.props

    return (
      <SiteLayout currentPath="/">
        <Container className="pt-8 pb-12 sm:pt-10">
          <nav aria-label="Jejak" className="font-mono text-xs text-gray-600 dark:text-gray-400">
            <a href="/" className="underline underline-offset-4">
              Semua catatan
            </a>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-gray-950 dark:text-white">{category.name}</span>
          </nav>

          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h1 className="text-2xl/8 font-semibold tracking-[-0.01em] text-gray-950 dark:text-white">
              {category.name}
            </h1>
            <p className="font-mono text-xs text-gray-600 dark:text-gray-400">
              {posts.length} catatan
            </p>
          </div>
          <p className="mt-2 max-w-2xl text-base/7 text-gray-700 dark:text-gray-300">
            {category.description}
          </p>

          <div className="mt-5">
            <IndexFilters
              categories={categories}
              total={total}
              currentSlug={category.slug}
              search={false}
            />
          </div>

          <div className="mt-6">
            <PostIndex posts={posts} />
          </div>
        </Container>
      </SiteLayout>
    )
  }
}
