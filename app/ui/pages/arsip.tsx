import type { Handle } from 'remix/ui'

import { categoryUrl, type Category, type Post } from '../../lib/posts.ts'
import { PostList } from '../post-card.tsx'
import { Container, SiteLayout } from '../site-layout.tsx'

export function ArsipPage(handle: Handle<{
  posts: Post[]
  categories: (Category & { count: number })[]
}>) {
  return () => {
    let { posts, categories } = handle.props

    return (
      <SiteLayout currentPath="/arsip">
        <Container className="py-16">
          <h1 className="text-3xl/10 font-normal tracking-tight text-gray-950 dark:text-white">
            Semua artikel
          </h1>
          <p className="mt-4 max-w-2xl text-base/7 text-gray-600 dark:text-gray-400">
            {posts.length} tulisan, diurutkan dari yang terbaru.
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

          <div className="mt-12 border-t border-gray-950/5 pt-8 dark:border-white/10">
            <PostList posts={posts} />
          </div>
        </Container>
      </SiteLayout>
    )
  }
}
