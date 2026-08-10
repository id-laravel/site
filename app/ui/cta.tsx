import type { Handle } from 'remix/ui'

import { site } from '../lib/site.ts'

/**
 * Closing call to action for a knowledge-sharing site: an invitation to write,
 * not to buy. Deliberately quiet so it reads as an open door rather than an ad
 * interrupting the article.
 */
export function ContributeCta(handle: Handle<{ compact?: boolean }>) {
  return () => (
    <aside
      className={
        handle.props.compact
          ? 'rounded-2xl bg-gray-950/2.5 p-6 outline outline-gray-950/5 dark:bg-white/5 dark:outline-white/10'
          : 'rounded-2xl bg-gray-950/2.5 p-8 outline outline-gray-950/5 sm:p-10 dark:bg-white/5 dark:outline-white/10'
      }
    >
      <h2 className="text-lg/7 font-medium tracking-tight text-gray-950 dark:text-white">
        Punya pengalaman yang layak dibagikan?
      </h2>
      <p className="mt-3 max-w-xl text-sm/7 text-gray-600 dark:text-gray-400">
        Situs ini dirawat komunitas dan isinya tumbuh dari tulisan sukarela. Satu catatan singkat
        pun berguna — sering kali justru masalah kecil yang paling sulit dicari jawabannya dalam
        bahasa Indonesia.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href="/kontak"
          className="rounded-full bg-gray-950 px-3.5 py-1 text-sm/7 font-semibold text-white hover:bg-gray-800 dark:bg-white dark:text-gray-950 dark:hover:bg-gray-200"
        >
          Cara berkontribusi
        </a>
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full px-3.5 py-1 text-sm/7 font-semibold text-gray-950 outline outline-gray-950/10 hover:bg-gray-950/5 dark:text-white dark:outline-white/15 dark:hover:bg-white/5"
        >
          Buka di GitHub
        </a>
      </div>
    </aside>
  )
}
