import type { Handle, RemixNode } from 'remix/ui'

import { cx } from '../lib/cx.ts'
import { navigation, site, trademark } from '../lib/site.ts'
import { IconButton } from './button.tsx'
import { CloseIcon, MenuIcon } from './icons.tsx'
import { Logo } from './logo.tsx'

function SiteHeader(handle: Handle<{ currentPath?: string }>) {
  return () => {
    let { currentPath } = handle.props

    return (
      <header className="sticky top-0 z-30 border-b border-gray-950/5 bg-white/85 backdrop-blur-md dark:border-white/10 dark:bg-gray-950/85">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-x-6 px-4 py-3.5 sm:px-6">
          <a href="/" aria-label={`${site.name} — beranda`}>
            <Logo />
          </a>

          <nav className="flex items-center gap-x-6 text-sm/6 max-md:hidden">
            {navigation.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                aria-current={currentPath?.startsWith(href) ? 'page' : undefined}
                className={cx(
                  'text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white',
                  'aria-[current=page]:font-medium aria-[current=page]:text-gray-950 dark:aria-[current=page]:text-white',
                )}
              >
                {label}
              </a>
            ))}
            <a
              href="/kontak"
              className="rounded-full bg-gray-950 px-3.5 py-1 text-sm/6 font-semibold text-white hover:bg-gray-800 dark:bg-white dark:text-gray-950 dark:hover:bg-gray-200"
            >
              Konsultasi
            </a>
          </nav>

          <IconButton className="md:hidden" data-dialog-open="#site-nav">
            <MenuIcon className="fill-gray-950 dark:fill-white" />
          </IconButton>
        </div>

        <MobileNavigation />
      </header>
    )
  }
}

// Uses the same data-dialog hooks the template wires up in app.ts.
function MobileNavigation() {
  return () => (
    <div data-dialog id="site-nav" className="hidden md:hidden">
      <div className="fixed inset-0 z-40 bg-gray-950/25" data-dialog-backdrop />
      <div data-dialog-backdrop className="fixed inset-0 z-40 flex justify-end pl-11">
        <div className="w-full max-w-2xs bg-white px-4 py-5 ring ring-gray-950/10 sm:px-6 dark:bg-gray-950 dark:ring-white/10">
          <div className="flex justify-end">
            <IconButton data-dialog-close>
              <CloseIcon className="stroke-gray-950 dark:stroke-white" />
            </IconButton>
          </div>
          <div className="mt-4 flex flex-col gap-y-1">
            {navigation.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="rounded-md px-3 py-1.5 text-base/7 font-medium text-gray-950 hover:bg-gray-950/5 dark:text-white dark:hover:bg-white/5"
              >
                {label}
              </a>
            ))}
            <a
              href="/kontak"
              className="mt-3 rounded-full bg-gray-950 px-3.5 py-1.5 text-center text-sm/6 font-semibold text-white dark:bg-white dark:text-gray-950"
            >
              Konsultasi
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

function SiteFooter() {
  return () => (
    <footer className="mt-24 border-t border-gray-950/5 dark:border-white/10">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-14 sm:grid-cols-3 sm:px-6">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm/6 text-gray-600 dark:text-gray-400">
            {site.description}
          </p>
        </div>

        <div>
          <h2 className="text-sm/6 font-semibold text-gray-950 dark:text-white">Jelajahi</h2>
          <ul className="mt-3 space-y-2 text-sm/6 text-gray-600 dark:text-gray-400">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="hover:text-gray-950 dark:hover:text-white">
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href={site.github} className="hover:text-gray-950 dark:hover:text-white">
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm/6 font-semibold text-gray-950 dark:text-white">Kontak</h2>
          <p className="mt-3 text-sm/6 text-gray-600 dark:text-gray-400">
            Kritik, saran, tawaran kerja sama, atau kebutuhan pengembangan sistem informasi bisa
            dikirim ke{' '}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-gray-950 underline underline-offset-4 dark:text-white"
            >
              {site.email}
            </a>
            .
          </p>
        </div>
      </div>

      <div className="border-t border-gray-950/5 dark:border-white/10">
        <div className="mx-auto max-w-5xl space-y-2 px-4 py-6 text-xs/5 text-gray-500 sm:px-6">
          <p>
            {site.since} – {new Date().getFullYear()} {site.name}. Dibangun dengan Remix dan
            Tailwind CSS.
          </p>
          <p>
            {trademark.disclaimer} {trademark.notice}{' '}
            <a
              href={trademark.policyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-gray-700 dark:hover:text-gray-300"
            >
              Kebijakan merek dagang Laravel
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  )
}

export function SiteLayout(handle: Handle<{ currentPath?: string; children: RemixNode }>) {
  return () => (
    <div className="flex min-h-screen flex-col">
      <SiteHeader currentPath={handle.props.currentPath} />
      <main className="flex-auto">{handle.props.children}</main>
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
