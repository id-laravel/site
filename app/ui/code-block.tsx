import type { Handle } from 'remix/ui'

import { highlight, languageLabel } from '../lib/highlight.ts'
import { CheckIcon, CopyIcon } from './icons.tsx'

/**
 * A highlighted code block with a copy button.
 *
 * Highlighting happens on the server and ships as elements, so the code is
 * already coloured in the HTML — no flash of unstyled code, and it still reads
 * correctly with JavaScript disabled (only the copy button needs JS).
 */
export function CodeBlock(handle: Handle<{ code: string; lang: string }>) {
  return () => {
    let { code, lang } = handle.props
    let { language, tokens } = highlight(code, lang)
    let label = languageLabel(language)

    return (
      <div className="code-block group">
        <div className="code-block__actions">
          {label ? <span className="code-block__lang">{label}</span> : null}
          <button
            type="button"
            data-copy
            className="code-block__copy"
            aria-label="Salin kode ke papan klip"
          >
            <span data-copy-idle className="contents">
              <CopyIcon />
              Salin
            </span>
            <span data-copy-done className="hidden">
              <CheckIcon />
              Tersalin
            </span>
          </button>
        </div>

        <pre data-lang={language !== 'plain' ? language : undefined}>
          <code>
            {tokens.map((token, index) =>
              token.type === 'plain' ? (
                token.value
              ) : (
                <span key={index} className={`tok-${token.type}`}>
                  {token.value}
                </span>
              ),
            )}
          </code>
        </pre>
      </div>
    )
  }
}
