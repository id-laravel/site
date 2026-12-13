import type { Handle } from 'remix/ui'

import type { BlockNode, Heading } from '../../lib/markdown.ts'
import { eraNote, formatDate, postUrl, type Post } from '../../lib/posts.ts'
import { ContributeCta } from '../cta.tsx'
import { Markdown } from '../markdown.tsx'
import { CategoryPill, PostMeta } from '../post-card.tsx'
import { SiteLayout } from '../site-layout.tsx'
import { TableOfContents } from '../table-of-contents.tsx'

export function PostPage(handle: Handle<{
  post: Post
  content: BlockNode[]
  headings: Heading[]
  previous: Post | null
  next: Post | null
  related: Post[]
}>) {
  return () => {
    let { post, content, headings, previous, next, related } = handle.props
    let note = eraNote(post.date)

    return (
      <SiteLayout currentPath="/">
        <div className="mx-auto max-w-5xl px-4 pt-8 pb-4 sm:px-6 sm:pt-10">
          <a
            href="/"
            className="inline-flex min-h-11 items-center font-mono text-xs text-gray-700 underline underline-offset-4 dark:text-gray-300"
          >
            &larr; Semua catatan
          </a>

          <div className="mt-2 xl:grid xl:grid-cols-[minmax(0,42rem)_14rem] xl:justify-between xl:gap-x-12">
            <article className="min-w-0">
              <header>
                <PostMeta post={post} />

                <h1 className="mt-3 text-3xl/10 font-semibold tracking-tight text-balance text-gray-950 sm:text-4xl/11 dark:text-white">
                  {post.title}
                </h1>

                {post.categories.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {post.categories.map((category) => (
                      <CategoryPill key={category} slug={category} />
                    ))}
                  </div>
                ) : null}

                <p className="mt-6 border-l-4 border-gray-950 bg-gray-100 py-3 pr-4 pl-4 text-base/7 text-gray-800 dark:border-white dark:bg-white/5 dark:text-gray-200">
                  <strong className="font-semibold">Ditulis {formatDate(post.date)}.</strong>{' '}
                  {note}{' '}
                  <a
                    href="https://laravel.com/docs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline underline-offset-4"
                  >
                    Cek dokumentasi resmi Laravel
                  </a>{' '}
                  untuk versi terbaru.
                </p>
              </header>

              {headings.length > 1 ? (
                <details className="mt-8 border-y border-gray-950/20 py-1 xl:hidden dark:border-white/25">
                  <summary className="flex min-h-11 cursor-pointer items-center font-mono text-xs text-gray-950 dark:text-white">
                    Daftar isi ({headings.length})
                  </summary>
                  <ul className="space-y-1 pb-3 text-base/7 text-gray-800 dark:text-gray-200">
                    {headings.map((heading) => (
                      <li key={heading.id} className={heading.level === 3 ? 'pl-4' : ''}>
                        <a href={`#${heading.id}`} className="inline-flex min-h-11 items-center underline underline-offset-4">
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : null}

              <div id="content" className="prose mt-10">
                <Markdown blocks={content} />
              </div>

              <div className="mt-16">
                <ContributeCta compact />
              </div>

              {previous || next ? (
                <nav aria-label="Artikel lain" className="mt-12 grid gap-px bg-gray-950/15 sm:grid-cols-2 dark:bg-white/20">
                  {previous ? (
                    <a href={postUrl(previous.slug)} className="group block bg-gray-50 p-4 hover:bg-[var(--hl)] hover:text-gray-950 dark:bg-gray-950">
                      <span className="font-mono text-xs text-gray-600 group-hover:text-gray-950 dark:text-gray-400 dark:group-hover:text-white">&larr; Lebih lama</span>
                      <span className="mt-1 block text-base/6 font-medium text-gray-950 dark:text-white">{previous.title}</span>
                    </a>
                  ) : (
                    <div className="hidden bg-gray-50 sm:block dark:bg-gray-950" />
                  )}
                  {next ? (
                    <a href={postUrl(next.slug)} className="group block bg-gray-50 p-4 sm:text-right hover:bg-[var(--hl)] hover:text-gray-950 dark:bg-gray-950">
                      <span className="font-mono text-xs text-gray-600 group-hover:text-gray-950 dark:text-gray-400 dark:group-hover:text-white">Lebih baru &rarr;</span>
                      <span className="mt-1 block text-base/6 font-medium text-gray-950 dark:text-white">{next.title}</span>
                    </a>
                  ) : null}
                </nav>
              ) : null}

              {related.length > 0 ? (
                <section className="mt-12">
                  <h2 className="font-mono text-xs text-gray-600 dark:text-gray-400">Catatan terkait</h2>
                  <ul className="mt-2">
                    {related.map((item) => (
                      <li key={item.slug}>
                        <a
                          href={postUrl(item.slug)}
                          className="flex min-h-11 items-center border-t border-gray-950/10 text-lg/7 text-gray-950 dark:border-white/10 dark:text-white"
                        >
                          <span className="hl-target">{item.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </article>

            {headings.length > 1 ? (
              <aside className="hidden xl:block">
                <div className="sticky top-24">
                  <TableOfContents headings={headings} />
                </div>
              </aside>
            ) : null}
          </div>
        </div>
      </SiteLayout>
    )
  }
}
