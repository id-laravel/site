import type { Handle } from 'remix/ui'

import type { Category, Post } from '../../lib/posts.ts'
import { ConsultationCta } from '../cta.tsx'
import { PostList } from '../post-card.tsx'
import { Container, SiteLayout } from '../site-layout.tsx'

export function KategoriPage(handle: Handle<{ category: Category; posts: Post[] }>) {
  return () => {
    let { category, posts } = handle.props

    return (
      <SiteLayout currentPath="/arsip">
        <Container className="py-16">
          <nav className="text-sm/6 text-gray-500">
            <a href="/arsip" className="hover:text-gray-950 dark:hover:text-white">
              Artikel
            </a>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-gray-950 dark:text-white">{category.name}</span>
          </nav>

          <h1 className="mt-4 text-3xl/10 font-normal tracking-tight text-gray-950 dark:text-white">
            {category.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base/7 text-gray-600 dark:text-gray-400">
            {category.description}
          </p>
          <p className="mt-2 text-sm/6 text-gray-500">{posts.length} artikel</p>

          <div className="mt-12 border-t border-gray-950/5 pt-8 dark:border-white/10">
            <PostList posts={posts} />
          </div>

          <div className="mt-20">
            <ConsultationCta />
          </div>
        </Container>
      </SiteLayout>
    )
  }
}
