import type { Handle } from 'remix/ui'

import {
  categoryName,
  formatDayMonth,
  groupByYear,
  laravelEra,
  postUrl,
  type Post,
} from '../lib/posts.ts'

/**
 * The index: every post as one text row, grouped by year, newest first.
 * Search is a progressive enhancement (see initIndexSearch in app.ts); without
 * JavaScript the list is simply complete.
 */
export function PostIndex(handle: Handle<{ posts: Post[] }>) {
  return () => {
    let groups = groupByYear(handle.props.posts)

    return (
      <div data-index>
        {groups.map(([year, items]) => (
          <section key={year} data-year>
            <h2 className="sticky top-14 z-10 flex items-baseline gap-3 bg-gray-50 py-2 font-mono text-xs text-gray-600 dark:bg-gray-950 dark:text-gray-400">
              <span className="text-sm font-semibold text-gray-950 dark:text-white">{year}</span>
              <span data-year-count data-total={items.length}>{items.length} catatan</span>
            </h2>
            <ul>
              {items.map((post) => {
                let first = post.categories[0]
                return (
                  <li
                    key={post.slug}
                    data-row
                    data-search={`${post.title} ${post.categories.map(categoryName).join(' ')} ${year}`.toLowerCase()}
                  >
                    <a
                      href={postUrl(post.slug)}
                      className="group grid grid-cols-[3.5rem_minmax(0,1fr)] items-baseline gap-x-4 border-t border-gray-950/10 py-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gray-950 sm:grid-cols-[4.5rem_minmax(0,1fr)_auto] dark:border-white/10 dark:focus-visible:outline-white"
                    >
                      <time
                        dateTime={post.date}
                        className="font-mono text-xs tabular-nums text-gray-600 dark:text-gray-400"
                      >
                        {formatDayMonth(post.date)}
                      </time>
                      <span className="text-lg/7 font-medium text-pretty text-gray-950 dark:text-white">
                        <span className="hl-target">{post.title}</span>
                      </span>
                      <span className="col-start-2 mt-1 flex items-center gap-3 font-mono text-xs text-gray-600 sm:col-start-3 sm:mt-0 dark:text-gray-400">
                        {first ? <span>{categoryName(first)}</span> : null}
                        <span
                          className="border border-gray-950/25 px-1.5 text-gray-800 dark:border-white/30 dark:text-gray-200"
                          title={`Ditulis saat ${laravelEra(post.date).name} adalah versi terbaru`}
                        >
                          {laravelEra(post.date).short}
                        </span>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
        <p data-index-empty hidden role="status" className="border-t border-gray-950/10 py-10 text-lg/7 text-gray-700 dark:border-white/10 dark:text-gray-300">
          Tidak ada catatan yang cocok. Coba kata lain, atau pilih salah satu kategori di atas.
        </p>
      </div>
    )
  }
}

/** Search box + category chips shared by the home page and category pages. */
export function IndexFilters(handle: Handle<{
  categories: { slug: string; name: string; count: number }[]
  total: number
  currentSlug?: string
  search?: boolean
}>) {
  return () => {
    let { categories, total, currentSlug, search = true } = handle.props
    let chip =
      'inline-flex min-h-11 shrink-0 items-center gap-2 border px-3 font-mono text-xs sm:min-h-9 border-gray-950/25 text-gray-800 hover:bg-[var(--hl)] hover:text-gray-950 dark:border-white/30 dark:text-gray-200 dark:hover:text-white aria-[current=page]:border-gray-950 aria-[current=page]:bg-[var(--hl)] aria-[current=page]:text-gray-950 dark:aria-[current=page]:border-white dark:aria-[current=page]:text-white'

    return (
      <div className="space-y-4">
        {search ? (
          <label className="block" data-index-search-wrap hidden>
            <span className="sr-only">Cari judul artikel</span>
            <input
              type="search"
              data-index-search
              autoComplete="off"
              placeholder="cari judul, misalnya: eloquent"
              className="block min-h-11 w-full border-0 border-b-2 border-gray-950 bg-transparent px-0 font-mono text-base text-gray-950 sm:text-sm placeholder:text-gray-500 focus:border-b-4 focus:outline-none dark:border-white dark:text-white dark:placeholder:text-gray-400"
            />
          </label>
        ) : null}
        <nav aria-label="Kategori">
          <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            <li>
              <a href="/" aria-current={currentSlug ? undefined : 'page'} className={chip}>
                Semua <span className="opacity-80">{total}</span>
              </a>
            </li>
            {categories.map((category) => (
              <li key={category.slug}>
                <a
                  href={`/kategori/${category.slug}/`}
                  aria-current={currentSlug === category.slug ? 'page' : undefined}
                  className={chip}
                >
                  {category.name} <span className="opacity-80">{category.count}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    )
  }
}
