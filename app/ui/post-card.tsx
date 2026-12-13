import type { Handle } from 'remix/ui'

import { categoryName, categoryUrl, formatDate } from '../lib/posts.ts'
import type { Post } from '../lib/posts.ts'

/** Category tag: mono, outlined, links to the category index. */
export function CategoryPill(handle: Handle<{ slug: string }>) {
  return () => (
    <a
      href={categoryUrl(handle.props.slug)}
      className="inline-flex min-h-11 items-center sm:min-h-8 border border-gray-950/20 px-2.5 font-mono text-xs text-gray-700 hover:bg-[var(--hl)] hover:text-gray-950 dark:border-white/25 dark:text-gray-300 dark:hover:text-white"
    >
      {categoryName(handle.props.slug)}
    </a>
  )
}

export function PostMeta(handle: Handle<{ post: Post }>) {
  return () => {
    let { post } = handle.props

    return (
      <p className="flex flex-wrap items-center gap-x-3 font-mono text-xs text-gray-600 dark:text-gray-400">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden="true">/</span>
        <span>{post.author}</span>
        <span aria-hidden="true">/</span>
        <span>{post.readingMinutes} menit baca</span>
      </p>
    )
  }
}
