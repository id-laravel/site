import type { Handle } from 'remix/ui'
import type { RemixNode } from 'remix/ui'

import { cx } from '../lib/cx.ts'

export function Breadcrumbs(handle: Handle<{ children: RemixNode }>) {
  return () => {
  let { children } = handle.props

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-x-2 text-sm/6">
      {children}
    </nav>
  )
}
}

export function BreadcrumbHome() {
  return () => {

  return (
    <a href="/" className="min-w-0 shrink-0 text-gray-950 dark:text-white">
      Compass
    </a>
  )
}
}

export function Breadcrumb(handle: Handle<{
  href?: string
  children: RemixNode
  className?: string
}>) {
  return () => {
  let {
  href,
  children,
  className,
} = handle.props

  if (href) {
    return (
      <a href={href} className={cx(className, 'min-w-0 truncate text-gray-950 dark:text-white')}>
        {children}
      </a>
    )
  }

  return (
    <span
      className={cx(
        className,
        'min-w-0 truncate text-gray-950 last:text-gray-600 dark:last:text-gray-400',
      )}
    >
      {children}
    </span>
  )
}
}

export function BreadcrumbSeparator(handle: Handle<{ className?: string }>) {
  return () => {
  let { className } = handle.props

  return <span className={cx(className, 'text-gray-950/25 dark:text-white/25')}>/</span>
}
}
