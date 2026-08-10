import type { Handle } from 'remix/ui'
import { ChevronRightIcon } from './icons.tsx'

export function NextPageLink(handle: Handle<{
  title: string
  description: string
  href: string
}>) {
  return () => {
  let {
  title,
  description,
  href,
} = handle.props

  return (
    <div className="flow-root">
      <a
        href={href}
        className="-mx-3 -my-2 block rounded-xl px-3 py-2 hover:bg-gray-950/4 dark:hover:bg-white/5"
      >
        <p className="flex items-center gap-3 text-sm/7 text-gray-500">
          Up next
          <ChevronRightIcon className="stroke-current" />
        </p>
        <p className="mt-3 text-base/7 font-medium text-gray-950 dark:text-white">{title}</p>
        <p className="text-sm/7 text-gray-700 dark:text-gray-400">{description}</p>
      </a>
    </div>
  )
}
}
