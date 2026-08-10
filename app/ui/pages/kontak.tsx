import { site } from '../../lib/site.ts'
import { Container, SiteLayout } from '../site-layout.tsx'

export function KontakPage() {
  return () => (
    <SiteLayout currentPath="/kontak">
      <Container className="py-16">
        <div className="max-w-2xl">
          <h1 className="text-3xl/10 font-normal tracking-tight text-gray-950 dark:text-white">
            Diskusi kebutuhan Anda
          </h1>
          <p className="mt-5 text-base/7 text-gray-600 dark:text-gray-400">
            Tim yang merawat situs ini membangun sistem informasi di atas Laravel untuk institusi
            dan perusahaan di Indonesia. Kalau Anda sedang merencanakan sebuah sistem — atau
            mewarisi aplikasi lama yang perlu dibenahi — ceritakan saja situasinya.
          </p>

          <div className="mt-10 rounded-2xl bg-gray-950/2.5 p-6 outline outline-gray-950/5 sm:p-8 dark:bg-white/5 dark:outline-white/10">
            <h2 className="text-sm/6 font-semibold text-gray-950 dark:text-white">
              Hubungi lewat email
            </h2>
            <p className="mt-3 text-sm/7 text-gray-600 dark:text-gray-400">
              Kirim email ke alamat di bawah. Supaya kami bisa menjawab dengan tepat, sertakan
              gambaran singkat kebutuhan, perkiraan lini masa, dan kondisi sistem yang berjalan
              sekarang.
            </p>
            <a
              href={`mailto:${site.email}?subject=Konsultasi%20pengembangan%20sistem%20informasi`}
              className="mt-6 inline-flex rounded-full bg-gray-950 px-4 py-1.5 text-sm/7 font-semibold text-white hover:bg-gray-800 dark:bg-white dark:text-gray-950 dark:hover:bg-gray-200"
            >
              {site.email}
            </a>
          </div>

          <div className="mt-10">
            <h2 className="text-sm/6 font-semibold text-gray-950 dark:text-white">
              Yang biasa kami kerjakan
            </h2>
            <ul className="mt-4 space-y-3 text-sm/7 text-gray-600 dark:text-gray-400">
              <li>Perancangan dan pembangunan sistem informasi internal di atas Laravel.</li>
              <li>Modernisasi dan migrasi aplikasi lama yang dibangun di atas Laravel.</li>
              <li>Integrasi antar sistem, penataan basis data, dan audit performa.</li>
              <li>Pendampingan tim pengembang internal.</li>
            </ul>
          </div>

          <p className="mt-10 text-sm/7 text-gray-600 dark:text-gray-400">
            Untuk hal di luar itu — kritik, saran, koreksi artikel, atau tawaran kolaborasi —
            alamat email yang sama tetap kami baca.
          </p>
        </div>
      </Container>
    </SiteLayout>
  )
}
