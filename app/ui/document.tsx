import type { Handle, RemixNode } from 'remix/ui'

import { routes } from '../routes.ts'
import { site } from '../lib/site.ts'

// Root HTML shell. The theme script runs before paint via the module entry;
// the `dark` class is applied client-side (see app/assets/theme.ts).
export function Document(handle: Handle<{
  title: string
  description?: string
  canonical?: string
  type?: 'website' | 'article'
  children: RemixNode
}>) {
  return () => {
    let { title, description, canonical, type = 'website', children } = handle.props

    return (
      <html lang={site.locale} className="scroll-pt-24 bg-gray-50 font-sans antialiased dark:bg-gray-950">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{title}</title>
          {description ? <meta name="description" content={description} /> : null}
          {canonical ? <link rel="canonical" href={canonical} /> : null}

          <meta property="og:site_name" content={site.name} />
          <meta property="og:title" content={title} />
          <meta property="og:type" content={type} />
          {description ? <meta property="og:description" content={description} /> : null}
          {canonical ? <meta property="og:url" content={canonical} /> : null}
          <meta name="twitter:card" content="summary" />

          <link rel="icon" href="/favicon.ico" sizes="any" />
          <link
            rel="alternate"
            type="application/atom+xml"
            title={`${site.name} Atom Feed`}
            href="/feed.atom"
          />
          <meta name="theme-color" content="#f6f2e8" />
          {/* Apply the saved theme before first paint so dark mode does not flash. */}
          <script>{`(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}})()`}</script>
          <link
            rel="preload"
            href="/fonts/newsreader-latin-wght-normal.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
          <link rel="stylesheet" href="/styles.css" />
          <script type="module" src={routes.assets.href({ path: 'app/assets/entry.ts' })} />
        </head>
        <body className="bg-gray-50 text-gray-950 dark:bg-gray-950 dark:text-white">
          <div className="isolate">{children}</div>
        </body>
      </html>
    )
  }
}
