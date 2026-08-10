import type { Handle } from 'remix/ui'
import type { RemixNode } from 'remix/ui'

import { Navbar } from './navbar.tsx'

export function CenteredPageLayout(handle: Handle<{
  breadcrumbs: RemixNode
  children: RemixNode
}>) {
  return () => {
  let {
  breadcrumbs,
  children,
} = handle.props

  return (
    <div className="pb-30">
      <Navbar>
        <div className="min-w-0">{breadcrumbs}</div>
      </Navbar>
      <div className="px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">{children}</div>
      </div>
    </div>
  )
}
}
