import { site } from '../../lib/site.ts'
import { Container, SiteLayout } from '../site-layout.tsx'

export function KontakPage() {
  return () => (
    <SiteLayout currentPath="/kontak">
      <Container className="py-16">
        <div className="max-w-2xl">
          <h1 className="text-3xl/10 font-semibold tracking-[-0.01em] text-gray-950 dark:text-white">
            Kontak &amp; kontribusi
          </h1>
          <p className="mt-5 text-base/7 text-gray-600 dark:text-gray-400">
            ID Laravel dirawat komunitas dan seluruh isinya berasal dari tulisan sukarela. Tidak ada
            redaksi, tidak ada jadwal terbit — yang ada hanya orang-orang yang menuliskan apa yang
            baru saja mereka pelajari.
          </p>

          <div className="mt-10 rounded-none bg-gray-950/2.5 p-6 outline outline-gray-950/5 sm:p-8 dark:bg-white/5 dark:outline-white/10">
            <h2 className="text-sm/6 font-semibold text-gray-950 dark:text-white">
              Mengirim tulisan
            </h2>
            <p className="mt-3 text-sm/7 text-gray-600 dark:text-gray-400">
              Cara paling mudah lewat GitHub: tambahkan satu berkas Markdown di{' '}
              <code className="rounded bg-gray-950/5 px-1 py-0.5 text-xs dark:bg-white/10">
                app/data/posts/
              </code>{' '}
              lalu buka pull request. Formatnya dijelaskan di README. Belum terbiasa dengan Git?
              Kirim saja naskahnya lewat email, biar kami yang bantu memasukkan.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-none bg-gray-950 px-4 py-1.5 text-sm/7 font-semibold text-white hover:bg-gray-800 dark:bg-white dark:text-gray-950 dark:hover:bg-gray-200"
              >
                Buka repositori
              </a>
              <a
                href={`mailto:${site.email}?subject=Kontribusi%20tulisan`}
                className="inline-flex rounded-none px-4 py-1.5 text-sm/7 font-semibold text-gray-950 outline outline-gray-950/10 hover:bg-gray-950/5 dark:text-white dark:outline-white/15 dark:hover:bg-white/5"
              >
                Kirim lewat email
              </a>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="text-sm/6 font-semibold text-gray-950 dark:text-white">
              Yang juga kami tunggu
            </h2>
            <ul className="mt-4 space-y-3 text-sm/7 text-gray-600 dark:text-gray-400">
              <li>
                Koreksi artikel lama. Sebagian tulisan menyasar Laravel versi lawas dan pasti ada
                yang sudah tidak berlaku — catatan pembaruan sangat membantu pembaca baru.
              </li>
              <li>
                Gambar pengganti. Sejumlah ilustrasi artikel 2013–2015 hilang bersama layanan
                hosting yang sudah tutup, dan tempatnya kami tandai di halaman terkait.
              </li>
              <li>Usulan topik yang belum tergarap, atau pertanyaan yang sering Anda temui.</li>
              <li>Rekomendasi narasumber untuk rubrik Cerita Developer.</li>
            </ul>
          </div>

          <p className="mt-10 text-sm/7 text-gray-600 dark:text-gray-400">
            Untuk hal lain — kritik, saran, atau sekadar menyapa — kirim email ke{' '}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-gray-950 underline underline-offset-4 dark:text-white"
            >
              {site.email}
            </a>
            .
          </p>
        </div>
      </Container>
    </SiteLayout>
  )
}
