import type { Handle } from 'remix/ui'
import type { RemixNode } from 'remix/ui'

import { cx } from '../lib/cx.ts'

export function Button(handle: Handle<{
  className?: string
  type?: 'button' | 'submit'
  children: RemixNode
}>) {
  return () => {
  let {
  className,
  type = 'button',
  children,
} = handle.props

  return (
    <button
      type={type}
      className={cx(
        className,
        'rounded-none bg-gray-950 px-3.5 py-2.5 text-sm/6 font-semibold text-white hover:bg-gray-800 focus:outline-2 focus:outline-offset-2 focus:outline-gray-950 dark:focus:outline-white dark:bg-gray-700 dark:hover:bg-gray-600',
      )}
    >
      {children}
    </button>
  )
}
}

// The original wraps a Headless UI button; hover/focus states are plain CSS here.
export function IconButton(handle: Handle<{
  className?: string
  children: RemixNode
  [key: string]: unknown
}>) {
  return () => {
  let {
  className,
  children,
  ...props
} = handle.props

  return (
    <button
      type="button"
      className={cx(
        className,
        'relative *:relative',
        'before:absolute before:top-1/2 before:left-1/2 before:size-8 before:-translate-1/2 before:rounded-md',
        'before:bg-white/75 before:backdrop-blur-sm dark:before:bg-gray-950/75',
        'hover:before:bg-gray-950/5 dark:hover:before:bg-white/5',
        'focus:outline-hidden focus-visible:before:outline-2 focus-visible:before:outline-blue-700 focus-visible:before:outline-solid',
      )}
      {...props}
    >
      {children}
    </button>
  )
}
}
