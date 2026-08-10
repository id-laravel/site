import type { Handle } from 'remix/ui'

import type { BlockNode, Heading } from '../../lib/markdown.ts'
import { formatDate, postUrl, type Post } from '../../lib/posts.ts'
import { ConsultationCta } from '../cta.tsx'
import { Markdown } from '../markdown.tsx'
import { CategoryPill } from '../post-card.tsx'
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

    return (
      <SiteLayout>
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-x-12">
            <article className="min-w-0">
              <header>
                <div className="flex flex-wrap items-center gap-x-2 text-sm/6 text-gray-500">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span aria-hidden="true">&middot;</span>
                  <span>{post.author}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{post.readingMinutes} menit baca</span>
                </div>

                <h1 className="mt-3 text-3xl/10 font-normal tracking-tight text-balance text-gray-950 dark:text-white">
                  {post.title}
                </h1>

                {post.categories.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {post.categories.map((category) => (
                      <CategoryPill key={category} slug={category} />
                    ))}
                  </div>
                ) : null}
              </header>

              <div
                id="content"
                className="prose mt-10 border-t border-gray-950/5 pt-10 dark:border-white/10"
              >
                <Markdown blocks={content} />
              </div>

              <div className="mt-16">
                <ConsultationCta compact />
              </div>

              {previous || next ? (
                <nav className="mt-12 grid gap-4 border-t border-gray-950/5 pt-8 sm:grid-cols-2 dark:border-white/10">
                  {previous ? (
                    <a
                      href={postUrl(previous.slug)}
                      className="group rounded-xl p-4 outline outline-gray-950/10 hover:bg-gray-950/2.5 dark:outline-white/15 dark:hover:bg-white/5"
                    >
                      <div className="text-xs/5 text-gray-500">Artikel sebelumnya</div>
                      <div className="mt-1 text-sm/6 font-medium text-gray-950 dark:text-white">
                        {previous.title}
                      </div>
                    </a>
                  ) : (
                    <div />
                  )}
                  {next ? (
                    <a
                      href={postUrl(next.slug)}
                      className="group rounded-xl p-4 text-right outline outline-gray-950/10 hover:bg-gray-950/2.5 dark:outline-white/15 dark:hover:bg-white/5"
                    >
                      <div className="text-xs/5 text-gray-500">Artikel berikutnya</div>
                      <div className="mt-1 text-sm/6 font-medium text-gray-950 dark:text-white">
                        {next.title}
                      </div>
                    </a>
                  ) : null}
                </nav>
              ) : null}

              {related.length > 0 ? (
                <section className="mt-12 border-t border-gray-950/5 pt-8 dark:border-white/10">
                  <h2 className="text-sm/6 font-semibold text-gray-950 dark:text-white">
                    Artikel terkait
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {related.map((item) => (
                      <li key={item.slug}>
                        <a
                          href={postUrl(item.slug)}
                          className="text-sm/6 text-gray-700 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"
                        >
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </article>

            {headings.length > 1 ? (
              <aside className="mt-16 lg:mt-0 lg:block">
                <div className="lg:sticky lg:top-24">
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
