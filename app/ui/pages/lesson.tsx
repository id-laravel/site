import type { Handle } from 'remix/ui'
import type { getLesson } from '../../lib/lessons.ts'
import { getModules } from '../../lib/lessons.ts'
import { getHeadings, type BlockNode } from '../../lib/markdown.ts'
import { Breadcrumb, BreadcrumbHome, Breadcrumbs, BreadcrumbSeparator } from '../breadcrumbs.tsx'
import { Markdown } from '../markdown.tsx'
import { NextPageLink } from '../next-page-link.tsx'
import { SidebarLayout, SidebarLayoutContent } from '../sidebar-layout.tsx'
import { TableOfContents } from '../table-of-contents.tsx'
import { Video } from '../video-player.tsx'

export function LessonPage(handle: Handle<{
  lesson: NonNullable<ReturnType<typeof getLesson>>
  content: BlockNode[]
}>) {
  return () => {
  let {
  lesson,
  content,
} = handle.props

  let headings = getHeadings(content)

  return (
    <SidebarLayout modules={getModules()} currentPath={`/${lesson.id}`}>
      <SidebarLayoutContent
        breadcrumbs={
          <Breadcrumbs>
            <BreadcrumbHome />
            <BreadcrumbSeparator className="max-md:hidden" />
            <Breadcrumb href={`/#${lesson.module.id}`} className="max-md:hidden">
              {lesson.module.title}
            </Breadcrumb>
            <BreadcrumbSeparator />
            <Breadcrumb>{lesson.title}</Breadcrumb>
          </Breadcrumbs>
        }
      >
        <div className="mx-auto max-w-7xl">
          <div className="-mx-2 sm:-mx-4">
            {lesson.video && (
              <Video id="video" src={lesson.video.url} poster={lesson.video.thumbnail} />
            )}
          </div>
          <div className="mx-auto flex max-w-2xl gap-x-10 py-10 sm:py-14 lg:max-w-5xl">
            <div className="w-full flex-1">
              <div id="content" className="prose">
                <Markdown blocks={content} />
              </div>
              <div className="mt-16 border-t border-gray-200 pt-8 dark:border-white/10">
                {lesson.next ? (
                  <NextPageLink
                    title={lesson.next.title}
                    description={lesson.next.description}
                    href={`/${lesson.next.id}`}
                  />
                ) : (
                  <NextPageLink
                    title="Interviews"
                    description="Explore interviews with industry experts and thought leaders."
                    href="/interviews"
                  />
                )}
              </div>
            </div>
            <div className="hidden w-66 lg:block">
              <TableOfContents headings={headings} />
            </div>
          </div>
        </div>
      </SidebarLayoutContent>
    </SidebarLayout>
  )
}
}
