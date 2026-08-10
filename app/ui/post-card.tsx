import type { Handle } from 'remix/ui'

import { categoryName, categoryUrl, formatDate, postUrl, type Post } from '../lib/posts.ts'

export function CategoryPill(handle: Handle<{ slug: string }>) {
  return () => (
    <a
      href={categoryUrl(handle.props.slug)}
      className="rounded-full bg-gray-950/5 px-2.5 py-0.5 text-xs/5 font-medium text-gray-700 hover:bg-gray-950/10 dark:bg-white/10 dark:text-gray-300 dark:hover:bg-white/15"
    >
      {categoryName(handle.props.slug)}
    </a>
  )
}

export function PostMeta(handle: Handle<{ post: Post }>) {
  return () => {
    let { post } = handle.props

    return (
      <div className="flex flex-wrap items-center gap-x-2 text-sm/6 text-gray-500">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden="true">&middot;</span>
        <span>{post.author}</span>
        <span aria-hidden="true">&middot;</span>
        <span>{post.readingMinutes} menit baca</span>
      </div>
    )
  }
}

export function PostCard(handle: Handle<{ post: Post }>) {
  return () => {
    let { post } = handle.props

    return (
      <article className="group relative border-t border-gray-950/5 py-8 first:border-t-0 first:pt-0 dark:border-white/10">
        <PostMeta post={post} />

        <h2 className="mt-2 text-lg/7 font-medium tracking-tight text-pretty text-gray-950 dark:text-white">
          <a href={postUrl(post.slug)} className="hover:underline underline-offset-4">
            <span className="absolute inset-0" aria-hidden="true" />
            {post.title}
          </a>
        </h2>

        <p className="mt-2 max-w-2xl text-sm/7 text-gray-600 dark:text-gray-400">{post.excerpt}</p>

        {post.categories.length > 0 ? (
          <div className="relative z-10 mt-4 flex flex-wrap gap-2">
            {post.categories.map((category) => (
              <CategoryPill key={category} slug={category} />
            ))}
          </div>
        ) : null}
      </article>
    )
  }
}

export function PostList(handle: Handle<{ posts: Post[] }>) {
  return () => (
    <div className="flex flex-col">
      {handle.props.posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  )
}
