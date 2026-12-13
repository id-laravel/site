import type { Handle } from 'remix/ui'

import type { Category, Post } from '../../lib/posts.ts'
import { site } from '../../lib/site.ts'
import { IndexFilters, PostIndex } from '../post-index.tsx'
import { Container, SiteLayout } from '../site-layout.tsx'

export function HomePage(handle: Handle<{
  posts: Post[]
  categories: (Category & { count: number })[]
}>) {
  return () => {
    let { posts, categories } = handle.props
    let newest = posts[0]?.date.slice(0, 4)

    return (
      <SiteLayout currentPath="/">
        <Container className="pt-8 pb-12 sm:pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h1 className="text-2xl/8 font-semibold tracking-[-0.01em] text-balance text-gray-950 dark:text-white">
              Catatan Laravel berbahasa Indonesia
            </h1>
            <p
              data-index-count
              aria-live="polite"
              className="font-mono text-xs text-gray-600 dark:text-gray-400"
            >
              {posts.length} catatan, {site.since}&ndash;{newest}
            </p>
          </div>

          <div className="mt-5">
            <IndexFilters categories={categories} total={posts.length} />
          </div>

          <div className="mt-6">
            <PostIndex posts={posts} />
          </div>
        </Container>
      </SiteLayout>
    )
  }
}
