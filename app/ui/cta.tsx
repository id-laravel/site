import type { Handle } from 'remix/ui'

import { site } from '../lib/site.ts'

/**
 * Closing call to action for a knowledge-sharing site: an invitation to write,
 * not to buy. A ruled block, no card, so it reads as a margin note.
 */
export function ContributeCta(handle: Handle<{ compact?: boolean }>) {
  return () => (
    <aside className="border-y-2 border-gray-950 py-6 dark:border-white">
      <h2 className="text-xl/7 font-semibold tracking-tight text-gray-950 dark:text-white">
        Punya pengalaman yang layak dibagikan?
      </h2>
      <p className="mt-2 max-w-xl text-base/7 text-gray-700 dark:text-gray-300">
        {handle.props.compact
          ? 'Satu catatan singkat pun berguna, sering kali justru masalah kecil yang paling sulit dicari jawabannya.'
          : 'Situs ini dirawat komunitas dan isinya tumbuh dari tulisan sukarela. Satu catatan singkat pun berguna: sering kali justru masalah kecil yang paling sulit dicari jawabannya dalam bahasa Indonesia.'}
      </p>
      <p className="mt-4 flex flex-wrap gap-x-6 font-mono text-sm">
        <a href="/kontak/" className="inline-flex min-h-11 items-center font-semibold text-gray-950 dark:text-white">
          <span className="hl-target">Cara berkontribusi</span>
        </a>
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-gray-700 underline underline-offset-4 dark:text-gray-300"
        >
          Buka di GitHub
        </a>
      </p>
    </aside>
  )
}
