import type { Handle, RemixNode } from 'remix/ui'

import { cx } from '../lib/cx.ts'
import { navigation, site, trademark } from '../lib/site.ts'
import { Logo } from './logo.tsx'

function ThemeToggle() {
  return () => (
    <button
      type="button"
      data-theme-toggle
      className="inline-flex min-h-11 items-center px-1 font-mono text-xs text-gray-700 hover:text-gray-950 sm:min-h-9 dark:text-gray-300 dark:hover:text-white"
    >
      <span className="dark:hidden">Mode gelap</span>
      <span className="hidden dark:inline">Mode terang</span>
    </button>
  )
}

function SiteHeader(handle: Handle<{ currentPath?: string }>) {
  return () => {
    let { currentPath } = handle.props
    let isCurrent = (href: string) =>
      href === '/'
        ? currentPath === '/'
        : Boolean(currentPath?.startsWith(href.replace(/\/+$/, '')))

    return (
      <header className="sticky top-0 z-30 h-14 border-b border-gray-950 bg-gray-50/95 backdrop-blur-sm dark:border-white dark:bg-gray-950/95">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between gap-x-6 px-4 sm:px-6">
          <a href="/" aria-label={`${site.name}, beranda`} className="shrink-0">
            <Logo />
          </a>

          <nav aria-label="Utama" className="flex items-center gap-x-6 max-md:hidden">
            {navigation.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                aria-current={isCurrent(href) ? 'page' : undefined}
                className={cx(
                  'text-base text-gray-700 hover:text-gray-950 dark:text-gray-300 dark:hover:text-white',
                  'aria-[current=page]:font-semibold aria-[current=page]:text-gray-950 aria-[current=page]:underline aria-[current=page]:decoration-[var(--hl)] aria-[current=page]:decoration-4 aria-[current=page]:underline-offset-4 dark:aria-[current=page]:text-white',
                )}
              >
                {label}
              </a>
            ))}
            <a
              href="/kontak/"
              className="hl-target text-base font-semibold text-gray-950 dark:text-white"
            >
              Kontribusi
            </a>
            <ThemeToggle />
          </nav>

          <button
            type="button"
            data-dialog-open="#site-nav"
            aria-label="Buka menu"
            className="inline-flex min-h-11 items-center border border-gray-950 px-3 font-mono text-xs text-gray-950 md:hidden dark:border-white dark:text-white"
          >
            Menu
          </button>
        </div>

        <MobileNavigation />
      </header>
    )
  }
}

// Uses the same data-dialog hooks wired up in app.ts.
function MobileNavigation() {
  return () => (
    <div data-dialog id="site-nav" className="hidden md:hidden">
      <div data-dialog-backdrop className="fixed inset-0 top-14 z-40 bg-gray-950/40" />
      <div className="absolute inset-x-0 top-full z-50 border-b border-gray-950 bg-gray-50 px-4 pb-4 dark:border-white dark:bg-gray-950">
        <ul>
          {[...navigation, { label: 'Kontribusi', href: '/kontak/' }].map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="flex min-h-12 items-center border-t border-gray-950/10 text-lg font-medium text-gray-950 first:border-t-0 dark:border-white/10 dark:text-white"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex justify-between pt-2">
          <ThemeToggle />
          <button
            type="button"
            data-dialog-close
            className="inline-flex min-h-11 items-center px-1 font-mono text-xs text-gray-700 dark:text-gray-300"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  )
}

function SiteFooter() {
  return () => (
    <footer className="mt-20 border-t border-gray-950 dark:border-white">
      <div className="mx-auto max-w-5xl space-y-4 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <p className="text-base text-gray-950 dark:text-white">
            <span className="font-semibold">{site.name}</span>, komunitas sejak {site.since}.
          </p>
          <ul className="flex flex-wrap gap-x-6 font-mono text-xs text-gray-700 dark:text-gray-300">
            <li>
              <a href="/kontak/" className="inline-flex min-h-9 items-center underline underline-offset-4">
                Kirim tulisan
              </a>
            </li>
            <li>
              <a href="/feed.atom" className="inline-flex min-h-9 items-center underline underline-offset-4">
                Atom feed
              </a>
            </li>
            <li>
              <a href={site.github} className="inline-flex min-h-9 items-center underline underline-offset-4">
                GitHub
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex min-h-9 items-center underline underline-offset-4">
                Surel
              </a>
            </li>
          </ul>
        </div>
        <p className="max-w-3xl text-xs/5 text-gray-600 dark:text-gray-400">
          {trademark.disclaimer} {trademark.notice}{' '}
          <a
            href={trademark.policyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Kebijakan merek dagang Laravel
          </a>
          .
        </p>
      </div>
    </footer>
  )
}

export function SiteLayout(handle: Handle<{ currentPath?: string; children: RemixNode }>) {
  return () => (
    <div className="flex min-h-screen flex-col">
      <a
        href="#isi"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-gray-950 focus:px-3 focus:py-2 focus:text-gray-50"
      >
        Lompat ke isi
      </a>
      <SiteHeader currentPath={handle.props.currentPath} />
      <main id="isi" className="flex-auto">
        {handle.props.children}
      </main>
      <SiteFooter />
    </div>
  )
}

export function Container(handle: Handle<{ className?: string; children: RemixNode }>) {
  return () => (
    <div className={cx(handle.props.className, 'mx-auto max-w-5xl px-4 sm:px-6')}>
      {handle.props.children}
    </div>
  )
}
