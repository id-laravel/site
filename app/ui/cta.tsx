import type { Handle } from 'remix/ui'

/**
 * Contextual call to action shown under articles. Kept deliberately quiet so
 * it reads as an offer of help rather than an ad interrupting the tutorial.
 */
export function ConsultationCta(handle: Handle<{ compact?: boolean }>) {
  return () => (
    <aside
      className={
        handle.props.compact
          ? 'rounded-2xl bg-gray-950/2.5 p-6 outline outline-gray-950/5 dark:bg-white/5 dark:outline-white/10'
          : 'rounded-2xl bg-gray-950/2.5 p-8 outline outline-gray-950/5 sm:p-10 dark:bg-white/5 dark:outline-white/10'
      }
    >
      <h2 className="text-lg/7 font-medium tracking-tight text-gray-950 dark:text-white">
        Sedang membangun sistem informasi?
      </h2>
      {/* Phrased so the commercial offer is not presented as a Laravel-branded
          service: the team is the subject, and Laravel is named only as the
          technology the work is built on. */}
      <p className="mt-3 max-w-xl text-sm/7 text-gray-600 dark:text-gray-400">
        Tim yang merawat situs ini sudah lebih dari satu dekade membangun aplikasi di atas Laravel
        untuk institusi dan perusahaan di Indonesia. Ceritakan kebutuhan Anda — kami bantu petakan
        solusinya.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href="/kontak"
          className="rounded-full bg-gray-950 px-3.5 py-1 text-sm/7 font-semibold text-white hover:bg-gray-800 dark:bg-white dark:text-gray-950 dark:hover:bg-gray-200"
        >
          Diskusi kebutuhan
        </a>
        <a
          href="/tentang"
          className="rounded-full px-3.5 py-1 text-sm/7 font-semibold text-gray-950 outline outline-gray-950/10 hover:bg-gray-950/5 dark:text-white dark:outline-white/15 dark:hover:bg-white/5"
        >
          Tentang kami
        </a>
      </div>
    </aside>
  )
}
