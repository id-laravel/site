import type { Handle } from 'remix/ui'
import type { RemixNode } from 'remix/ui'

import { cx } from '../lib/cx.ts'

export function Bookshelf(handle: Handle<{ className?: string; children: RemixNode }>) {
  return () => {
  let { className, children } = handle.props

  return (
    <div className={cx(className, 'grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-5')}>
      {children}
    </div>
  )
}
}

export function Book(handle: Handle<{
  title: string
  author: string
  imageUrl: string
  imageWidth: number
  imageHeight: number
  href: string
}>) {
  return () => {
  let {
  title,
  author,
  imageUrl,
  imageWidth,
  imageHeight,
  href,
} = handle.props

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="row-span-2 grid grid-rows-subgrid gap-4"
    >
      <div className="relative w-full self-end">
        <img src={imageUrl} alt={title} width={imageWidth} height={imageHeight} className="h-auto w-full" />
      </div>
      <div>
        <p className="text-sm/6 font-semibold text-gray-950 dark:text-white">{title}</p>
        <p className="text-sm/6 text-gray-700 dark:text-gray-400">{author}</p>
      </div>
    </a>
  )
}
}
