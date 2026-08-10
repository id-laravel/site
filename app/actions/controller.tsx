import { createController } from 'remix/router'

import { assetServer } from '../assets.ts'
import { getInterview, getInterviewTranscript } from '../lib/interviews.ts'
import { getLesson } from '../lib/lessons.ts'
import { loadLessonContent } from '../lib/markdown.ts'
import { routes } from '../routes.ts'
import { Document } from '../ui/document.tsx'
import { LoginPage, OtpPage } from '../ui/pages/auth.tsx'
import { HomePage } from '../ui/pages/home.tsx'
import { InterviewPage } from '../ui/pages/interview.tsx'
import { InterviewsPage } from '../ui/pages/interviews.tsx'
import { LessonPage } from '../ui/pages/lesson.tsx'
import { ResourcesPage } from '../ui/pages/resources.tsx'

export default createController(routes, {
  actions: {
    async assets(context) {
      return (
        (await assetServer.fetch(context.request)) ?? new Response('Not Found', { status: 404 })
      )
    },

    home(context) {
      return context.render(
        <Document
          title="Compass - Navigate life with courage"
          description="A comprehensive journey that helps you navigate uncertainty and make choices aligned with your values and goals."
        >
          <HomePage />
        </Document>,
      )
    },

    login(context) {
      return context.render(
        <Document title="Login - Compass">
          <LoginPage />
        </Document>,
      )
    },

    otp(context) {
      return context.render(
        <Document title="Enter one-time password - Compass">
          <OtpPage />
        </Document>,
      )
    },

    interviews(context) {
      return context.render(
        <Document
          title="Interviews - Compass"
          description="Explore interviews with industry experts and thought leaders."
        >
          <InterviewsPage />
        </Document>,
      )
    },

    async interview(context) {
      let interview = getInterview(context.params.slug)
      if (!interview) return notFound()

      let transcript = await getInterviewTranscript(context.params.slug)

      return context.render(
        <Document title={`${interview.name} - Compass`} description={interview.subtitle}>
          <InterviewPage interview={interview} transcript={transcript} />
        </Document>,
      )
    },

    resources(context) {
      return context.render(
        <Document
          title="Resources - Compass"
          description="A collection of resources that can help you navigate uncertainty and make choices aligned with your values and goals."
        >
          <ResourcesPage />
        </Document>,
      )
    },

    async lesson(context) {
      let lesson = getLesson(context.params.slug)
      if (!lesson) return notFound()

      let content = await loadLessonContent(context.params.slug)
      if (!content) return notFound()

      return context.render(
        <Document title={`${lesson.title} - Compass`} description={lesson.description}>
          <LessonPage lesson={lesson} content={content} />
        </Document>,
      )
    },
  },
})

function notFound(): Response {
  return new Response('Not Found', { status: 404, headers: { 'Content-Type': 'text/plain' } })
}
