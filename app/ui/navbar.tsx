import type { Handle } from 'remix/ui'
import type { RemixNode } from 'remix/ui'

import { IconButton } from './button.tsx'
import { ChevronDownIcon, CloseIcon, MenuIcon } from './icons.tsx'

const siteLinks: [string, string][] = [
  ['Course', '/'],
  ['Interviews', '/interviews'],
  ['Resources', '/resources'],
]

const accountLinks: [string, string][] = [
  ['Settings', '#'],
  ['Support', '#'],
  ['Sign out', '/login'],
]

export function Navbar(handle: Handle<{ children: RemixNode }>) {
  return () => {
  let { children } = handle.props

  return (
    <div className="sticky top-0 z-10 flex items-center justify-between gap-x-8 bg-white/90 px-4 py-4 backdrop-blur-sm sm:px-6 dark:bg-gray-950/90">
      {children}
      <SiteNavigation />
    </div>
  )
}
}

// Dialog + dropdown behaviors are driven by the data-* hooks in app.ts.
function MobileNavigation() {
  return () => {

  return (
    <div data-dialog id="mobile-nav" className="hidden lg:hidden">
      <div className="fixed inset-0 z-20 bg-gray-950/25" data-dialog-backdrop />
      <div data-dialog-backdrop className="fixed inset-0 z-20 flex justify-end pl-11">
        <div className="w-full max-w-2xs bg-white px-4 py-5 ring ring-gray-950/10 sm:px-6 dark:bg-gray-950 dark:ring-white/10">
          <div className="flex justify-end">
            <IconButton data-dialog-close>
              <CloseIcon className="stroke-gray-950 dark:stroke-white" />
            </IconButton>
          </div>
          <div className="mt-4">
            <div className="flex flex-col gap-y-2">
              {siteLinks.map(([title, href]) => (
                <a
                  key={href}
                  href={href}
                  className="block rounded-md px-4 py-1.5 text-lg/7 font-medium tracking-tight text-gray-950 hover:bg-gray-950/5 dark:text-white dark:hover:bg-white/5"
                >
                  {title}
                </a>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-y-2">
              <h3 className="px-4 py-1 text-sm/7 text-gray-500">Account</h3>
              {accountLinks.map(([title, href], index) => (
                <a
                  key={index}
                  href={href}
                  className="rounded-md px-4 py-1 text-sm/7 font-semibold text-gray-950 hover:bg-gray-950/5 dark:text-white dark:hover:bg-white/5"
                >
                  {title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
}

function AccountDropdown() {
  return () => {

  return (
    <div className="relative">
      <button
        type="button"
        data-dropdown-button
        className="inline-flex items-center gap-x-2 focus:outline-none"
      >
        Account
        <ChevronDownIcon className="stroke-gray-950 dark:stroke-white" />
      </button>
      <div
        data-dropdown-menu
        className="absolute top-full right-0 z-20 mt-2 hidden min-w-38 rounded-lg bg-white/75 p-0.5 shadow-sm outline outline-gray-950/5 backdrop-blur-sm dark:bg-gray-950/75 dark:outline-white/10"
      >
        {accountLinks.map(([title, href], index) => (
          <a
            key={index}
            href={href}
            className="block rounded-md px-3 py-0.5 text-sm/7 text-gray-950 hover:bg-blue-500 hover:text-white focus:outline-none dark:text-white"
          >
            {title}
          </a>
        ))}
      </div>
    </div>
  )
}
}

function SiteNavigation() {
  return () => {

  return (
    <nav className="flex items-center">
      <IconButton className="lg:hidden" data-dialog-open="#mobile-nav">
        <MenuIcon className="fill-gray-950 dark:fill-white" />
      </IconButton>
      <MobileNavigation />
      <div className="flex gap-x-6 text-sm/6 text-gray-950 max-lg:hidden dark:text-white">
        {siteLinks.map(([title, href]) => (
          <a key={href} href={href}>
            {title}
          </a>
        ))}
        <AccountDropdown />
      </div>
    </nav>
  )
}
}
