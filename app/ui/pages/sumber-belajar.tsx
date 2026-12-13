import { ContentLink } from '../content-link.tsx'
import { PageSection } from '../page-section.tsx'
import { Container, SiteLayout } from '../site-layout.tsx'

type Resource = { title: string; description: string; href: string }

const OFFICIAL: Resource[] = [
  {
    title: 'Dokumentasi Laravel',
    description: 'Rujukan resmi dan paling mutakhir. Selalu mulai dari sini.',
    href: 'https://laravel.com/docs',
  },
  {
    title: 'Laravel News',
    description: 'Kabar rilis, paket baru, dan artikel pilihan dari ekosistem Laravel.',
    href: 'https://laravel-news.com',
  },
  {
    title: 'Laracasts',
    description: 'Tutorial video dari dasar sampai topik lanjutan.',
    href: 'https://laracasts.com',
  },
]

const INDONESIA: Resource[] = [
  {
    title: 'Laravolt',
    description: 'Platform admin untuk Laravel buatan Indonesia, lengkap dengan modul siap pakai.',
    href: 'https://github.com/laravolt/laravolt',
  },
  {
    title: 'Belajar PHP',
    description: 'Materi belajar PHP dan pengembangan web berbahasa Indonesia.',
    href: 'https://github.com/laravolt/belajar-php',
  },
]

export function SumberBelajarPage() {
  return () => (
    <SiteLayout currentPath="/sumber-belajar">
      <Container className="py-16">
        <h1 className="text-3xl/10 font-semibold tracking-[-0.01em] text-gray-950 dark:text-white">
          Sumber belajar
        </h1>
        <p className="mt-4 max-w-2xl text-base/7 text-gray-600 dark:text-gray-400">
          Arsip di situs ini bukan satu-satunya jalan. Berikut rujukan yang kami pakai sendiri
          ketika perlu jawaban yang mutakhir.
        </p>

        <div className="mt-16 space-y-16">
          <PageSection title={<h2>Rujukan utama</h2>}>
            <div className="max-w-2xl space-y-6">
              {OFFICIAL.map((resource) => (
                <ContentLink
                  key={resource.href}
                  type="article"
                  title={resource.title}
                  description={resource.description}
                  href={resource.href}
                />
              ))}
            </div>
          </PageSection>

          <PageSection title={<h2>Dari Indonesia</h2>}>
            <div className="max-w-2xl space-y-6">
              {INDONESIA.map((resource) => (
                <ContentLink
                  key={resource.href}
                  type="tool"
                  title={resource.title}
                  description={resource.description}
                  href={resource.href}
                />
              ))}
            </div>
          </PageSection>
        </div>
      </Container>
    </SiteLayout>
  )
}
