import type { Handle } from 'remix/ui'

import { cx } from '../lib/cx.ts'

/** The "ID" monogram: ink block, paper letters, a highlighter bar underneath. */
export function LogoMark(handle: Handle<{ className?: string }>) {
  return () => (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={handle.props.className}>
      <rect width="32" height="32" rx="4" className="fill-gray-950 dark:fill-gray-50" />
      <path
        d="M8.4 8.5h2.7v12H8.4v-12Zm5 0h4.3c4 0 6.6 2.4 6.6 6s-2.6 6-6.6 6h-4.3v-12Zm2.7 2.3v7.4h1.5c2.4 0 3.9-1.4 3.9-3.7s-1.5-3.7-3.9-3.7h-1.5Z"
        className="fill-gray-50 dark:fill-gray-950"
      />
      <rect x="8.4" y="23.5" width="15.9" height="2.6" className="fill-[#e4ee5e] dark:fill-[#b7c93a]" />
    </svg>
  )
}

export function Logo(handle: Handle<{ className?: string }>) {
  return () => (
    <span className={cx(handle.props.className, 'inline-flex items-center gap-2.5')}>
      <LogoMark className="h-7 w-7 shrink-0" />
      {/* The wordmark must not be the bare "Laravel" mark: that would present
          someone else's trademark as this site's own brand. Laravel's policy
          also asks that "Laravel" not lead a project name, so "ID" stays in
          front. See `trademark` in app/lib/site.ts. */}
      <span className="text-lg font-semibold tracking-tight text-gray-950 dark:text-white">
        ID Laravel
      </span>
    </span>
  )
}
