import type { Handle, RemixNode } from 'remix/ui'

import { routes } from '../routes.ts'

// Root HTML shell replacing the Next.js root layout. The theme script runs
// before paint via the module entry; the `dark` class is applied client-side
// (see app/assets/theme.ts).
export function Document(handle: Handle<{
  title: string
  description?: string
  children: RemixNode
}>) {
  return () => {
    let { title, description, children } = handle.props

    return (
      <html lang="en" className="scroll-pt-16 font-sans antialiased dark:bg-gray-950">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{title}</title>
          {description ? <meta name="description" content={description} /> : null}
          <link rel="icon" href="/favicon.ico" sizes="any" />
          <link rel="stylesheet" href="/styles.css" />
          <script type="module" src={routes.assets.href({ path: 'app/assets/entry.ts' })} />
        </head>
        <body>
          <div className="isolate">{children}</div>
        </body>
      </html>
    )
  }
}
