import type { Handle } from 'remix/ui'
import type { RemixNode } from 'remix/ui'

import type { Module } from '../lib/lessons.ts'
import { cx } from '../lib/cx.ts'
import { IconButton } from './button.tsx'
import { SidebarIcon } from './icons.tsx'
import { Navbar } from './navbar.tsx'

function CourseNavigation(handle: Handle<{
  modules: Module[]
  currentPath?: string
  className?: string
}>) {
  return () => {
  let {
  modules,
  currentPath,
  className,
} = handle.props

  return (
    <div className={cx(className, 'space-y-8')}>
      {modules.map((module) => (
        <div key={module.id}>
          <h2 className="text-base/7 font-semibold text-pretty text-gray-950 sm:text-sm/6 dark:text-white">
            {module.title}
          </h2>
          <ul className="mt-4 flex flex-col gap-4 border-l border-gray-950/10 text-base/7 text-gray-700 sm:mt-3 sm:gap-3 sm:text-sm/6 dark:border-white/10 dark:text-gray-400">
            {module.lessons.map((lesson) => (
              <li
                key={lesson.id}
                className={cx(
                  '-ml-px flex border-l border-transparent pl-4',
                  'hover:text-gray-950 hover:not-has-aria-[current=page]:border-gray-400 dark:hover:text-white',
                  'has-aria-[current=page]:border-gray-950 dark:has-aria-[current=page]:border-white',
                )}
              >
                <a
                  href={`/${lesson.id}`}
                  aria-current={`/${lesson.id}` === currentPath ? 'page' : undefined}
                  className="aria-[current=page]:font-medium aria-[current=page]:text-gray-950 dark:aria-[current=page]:text-white"
                >
                  {lesson.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
}

// Mobile course navigation dialog, opened via data-dialog-open (see app.ts).
function MobileNavigation(handle: Handle<{ modules: Module[]; currentPath?: string }>) {
  return () => {
  let { modules, currentPath } = handle.props

  return (
    <div data-dialog id="course-nav" className="hidden xl:hidden">
      <div data-dialog-backdrop className="fixed inset-0 z-20 bg-gray-950/25" />
      <div className="fixed inset-y-0 left-0 z-20 isolate w-sm max-w-[calc(100%-(--spacing(11)))] overflow-y-auto bg-white ring ring-gray-950/10 sm:w-xs dark:bg-gray-950 dark:ring-white/10">
        <div className="sticky top-0 z-10 px-4 py-4 sm:px-6">
          <div className="flex h-6 shrink-0">
            <IconButton data-dialog-close>
              <SidebarIcon className="shrink-0 stroke-gray-950 dark:stroke-white" />
            </IconButton>
          </div>
        </div>
        <CourseNavigation modules={modules} currentPath={currentPath} className="px-4 pb-4 sm:px-6" />
      </div>
    </div>
  )
}
}

// The collapsed state lives as a `data-sidebar-collapsed` attribute on the
// root (toggled by initSidebarToggle in app.ts); Tailwind group-data variants
// derive everything else.
export function SidebarLayout(handle: Handle<{
  modules: Module[]
  currentPath?: string
  children: RemixNode
}>) {
  return () => {
  let {
  modules,
  currentPath,
  children,
} = handle.props

  return (
    <div data-sidebar-root className="group">
      <aside className="fixed inset-y-0 left-0 w-2xs overflow-y-auto border-r border-gray-950/10 group-data-sidebar-collapsed:hidden max-xl:hidden dark:border-white/10">
        <nav aria-label="Course" className="px-6 py-4">
          <div className="sticky top-4 flex h-6">
            <IconButton data-sidebar-toggle>
              <SidebarIcon className="shrink-0 stroke-gray-950 dark:stroke-white" />
            </IconButton>
          </div>
          <div className="mt-3">
            <CourseNavigation modules={modules} currentPath={currentPath} className="max-xl:hidden" />
          </div>
        </nav>
      </aside>
      <MobileNavigation modules={modules} currentPath={currentPath} />
      <div className="xl:not-group-data-sidebar-collapsed:ml-(--container-2xs)">{children}</div>
    </div>
  )
}
}

export function SidebarLayoutContent(handle: Handle<{
  breadcrumbs: RemixNode
  children: RemixNode
}>) {
  return () => {
  let {
  breadcrumbs,
  children,
} = handle.props

  return (
    <>
      <Navbar>
        <div className="flex min-w-0 shrink items-center gap-x-4">
          <IconButton data-dialog-open="#course-nav" className="xl:hidden">
            <SidebarIcon className="shrink-0 stroke-gray-950 dark:stroke-white" />
          </IconButton>
          {/* Reopen button: only visible on xl when the sidebar is collapsed. */}
          <IconButton data-sidebar-toggle className="hidden xl:group-data-sidebar-collapsed:inline-block">
            <SidebarIcon className="shrink-0 stroke-gray-950 dark:stroke-white" />
          </IconButton>
          <div className="min-w-0">{breadcrumbs}</div>
        </div>
      </Navbar>
      <main className="px-4 sm:px-6">{children}</main>
    </>
  )
}
}
