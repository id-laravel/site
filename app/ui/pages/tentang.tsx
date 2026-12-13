import type { Handle } from 'remix/ui'

import { site, trademark } from '../../lib/site.ts'
import { ContributeCta } from '../cta.tsx'
import { Container, SiteLayout } from '../site-layout.tsx'

export function TentangPage(handle: Handle<{
  authors: { name: string; count: number }[]
  total: number
}>) {
  return () => {
    let { authors, total } = handle.props

    return (
      <SiteLayout currentPath="/tentang">
        <Container className="py-16">
          <h1 className="text-3xl/10 font-semibold tracking-[-0.01em] text-gray-950 dark:text-white">
            Tentang ID Laravel
          </h1>

          <div className="prose mt-8 max-w-2xl">
            <p>
              ID Laravel lahir pada {site.since} sebagai tempat menulis tutorial Laravel dalam
              bahasa Indonesia. Waktu itu dokumentasi berbahasa Indonesia masih langka, dan banyak
              teman yang berhenti di langkah pertama hanya karena kendala bahasa.
            </p>
            <p>
              Sampai hari ini arsipnya berisi {total} artikel — mulai dari instalasi Laravel 4,
              Eloquent, Blade, autentikasi, sampai trik editor yang jarang dibahas. Sebagian
              tulisannya memang menyasar versi Laravel lama. Kami sengaja tidak menghapusnya:
              konsep di baliknya sebagian besar masih relevan, dan arsip ini juga catatan sejarah
              bagaimana komunitas kita tumbuh.
            </p>
            <h2>Siapa yang menulis</h2>
            <p>
              Semua tulisan di sini kontribusi sukarela dari praktisi yang memakai Laravel
              sehari-hari:
            </p>
            <ul>
              {authors.map((author) => (
                <li key={author.name}>
                  {author.name} — {author.count} artikel
                </li>
              ))}
            </ul>
            <h2>Situs komunitas, bukan situs resmi</h2>
            <p>
              {trademark.disclaimer} Kami menulis <em>tentang</em> Laravel sebagai pengguna, bukan
              atas nama pemilik mereknya. Untuk dokumentasi resmi, rilis, dan pengumuman, rujuklah
              selalu ke <a href="https://laravel.com">laravel.com</a>.
            </p>
            <p>
              {trademark.notice} Penggunaan nama tersebut di situs ini terbatas pada rujukan
              deskriptif — menyebut Laravel dalam artikel dan menjelaskan bahwa sesuatu dibangun di
              atasnya — sebagaimana diizinkan{' '}
              <a href={trademark.policyUrl}>kebijakan merek dagang mereka</a>.
            </p>

            <h2>Ikut menulis</h2>
            <p>
              Punya pengalaman yang layak dibagikan? Kirimkan tulisan lewat{' '}
              <a href={site.github}>repositori GitHub</a> kami, atau sapa lewat{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>

          <div className="mt-16 max-w-2xl">
            <ContributeCta />
          </div>
        </Container>
      </SiteLayout>
    )
  }
}
