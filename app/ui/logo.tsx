import type { Handle } from 'remix/ui'

import { cx } from '../lib/cx.ts'

/** The "ID" monogram mark, used on its own in tight spots. */
export function LogoMark(handle: Handle<{ className?: string }>) {
  return () => (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={handle.props.className}>
      <rect width="32" height="32" rx="8" className="fill-red-600" />
      <path
        d="M8.4 9.5h2.7v13H8.4v-13Zm5 0h4.3c4 0 6.6 2.5 6.6 6.5s-2.6 6.5-6.6 6.5h-4.3v-13Zm2.7 2.4v8.2h1.5c2.4 0 3.9-1.5 3.9-4.1s-1.5-4.1-3.9-4.1h-1.5Z"
        className="fill-white"
      />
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
      <span className="text-base font-semibold tracking-tight text-gray-950 dark:text-white">
        ID Laravel
      </span>
    </span>
  )
}
