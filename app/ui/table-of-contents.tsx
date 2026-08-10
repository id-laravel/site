import type { Handle } from 'remix/ui'
import type { Heading } from '../lib/markdown.ts'
import { cx } from '../lib/cx.ts'

// Server-rendered table of contents. The active link is maintained by
// initTableOfContents in app.ts via the `data-toc` hook.
export function TableOfContents(handle: Handle<{ headings: Heading[] }>) {
  return () => {
  let { headings } = handle.props

  return (
    <nav data-toc className="sticky top-16">
      <h2 className="text-sm/6 font-semibold text-gray-950 dark:text-white">On this page</h2>
      <ul className="mt-3 flex flex-col gap-3 border-l border-gray-950/10 text-sm/6 text-gray-700 dark:border-white/10 dark:text-gray-400">
        {headings.map((heading) => (
          <li
            key={heading.id}
            className={cx(
              '-ml-px border-l border-transparent pl-4',
              'hover:text-gray-950 hover:not-has-aria-[current=location]:border-gray-400 dark:hover:text-white',
              'has-aria-[current=location]:border-gray-950 dark:has-aria-[current=location]:border-white',
            )}
          >
            <a
              href={`#${heading.id}`}
              className={cx(
                heading.level === 3 && 'pl-4',
                'block aria-[current=location]:font-medium aria-[current=location]:text-gray-950 dark:aria-[current=location]:text-white',
              )}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
}
