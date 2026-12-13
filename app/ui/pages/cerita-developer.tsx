import { site } from '../../lib/site.ts'
import { Container, SiteLayout } from '../site-layout.tsx'

/**
 * Placeholder for the interview series. The section ships empty on purpose:
 * the template arrived with fabricated interviewees, and publishing invented
 * people as real practitioners would misrepresent the community.
 */
export function CeritaDeveloperPage() {
  return () => (
    <SiteLayout currentPath="/cerita-developer">
      <Container className="py-16">
        <h1 className="text-3xl/10 font-semibold tracking-[-0.01em] text-gray-950 dark:text-white">
          Cerita developer
        </h1>
        <p className="mt-4 max-w-2xl text-base/7 text-gray-600 dark:text-gray-400">
          Wawancara dengan developer Indonesia yang membangun sesuatu dengan Laravel — bagaimana
          mereka mulai, keputusan teknis yang diambil, dan pelajaran yang didapat di jalan.
        </p>

        <div className="mt-12 max-w-2xl rounded-none border border-dashed border-gray-950/15 p-8 text-center dark:border-white/15">
          <h2 className="text-base/7 font-medium text-gray-950 dark:text-white">
            Rubrik ini sedang kami siapkan
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm/7 text-gray-600 dark:text-gray-400">
            Belum ada wawancara yang terbit. Kalau Anda punya cerita — atau ingin merekomendasikan
            seseorang — kami senang mendengarnya.
          </p>
          <a
            href={`mailto:${site.email}?subject=Usulan%20Cerita%20Developer`}
            className="mt-6 inline-flex rounded-none bg-gray-950 px-4 py-1.5 text-sm/7 font-semibold text-white hover:bg-gray-800 dark:bg-white dark:text-gray-950 dark:hover:bg-gray-200"
          >
            Usulkan cerita
          </a>
        </div>
      </Container>
    </SiteLayout>
  )
}
