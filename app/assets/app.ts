// Vanilla client behaviors. Everything uses event delegation on `document` so
// it keeps working across SPA navigations (the DOM is swapped, listeners stay).

function closest(target: EventTarget | null, selector: string): HTMLElement | null {
  if (!(target instanceof Element)) return null
  return target.closest(selector)
}

function initDialogs(): void {
  document.addEventListener('click', (event) => {
    let opener = closest(event.target, '[data-dialog-open]')
    if (opener) {
      let dialog = document.querySelector<HTMLElement>(opener.dataset.dialogOpen!)
      dialog?.classList.remove('hidden')
      return
    }

    let closer = closest(event.target, '[data-dialog-close]')
    if (closer) {
      closer.closest<HTMLElement>('[data-dialog]')?.classList.add('hidden')
      return
    }

    // Click on the backdrop closes the dialog.
    if (event.target instanceof HTMLElement && event.target.hasAttribute('data-dialog-backdrop')) {
      event.target.closest<HTMLElement>('[data-dialog]')?.classList.add('hidden')
    }

    // Navigating from a dialog link closes it too.
    let dialogLink = closest(event.target, '[data-dialog] a')
    if (dialogLink) {
      dialogLink.closest<HTMLElement>('[data-dialog]')?.classList.add('hidden')
    }
  })
}

function initTableOfContents(): void {
  function update(): void {
    let toc = document.querySelector<HTMLElement>('[data-toc]')
    let content = document.getElementById('content')
    if (!toc || !content) return

    let headings = Array.from(content.querySelectorAll<HTMLElement>('h2[id], h3[id]'))
    let active: string | null = null
    for (let heading of headings) {
      if (heading.getBoundingClientRect().top <= 96) active = heading.id
    }
    if (!active && headings.length > 0) active = headings[0]!.id

    for (let link of toc.querySelectorAll<HTMLElement>('a[href^="#"]')) {
      if (link.getAttribute('href') === `#${active}`) {
        link.setAttribute('aria-current', 'location')
      } else {
        link.removeAttribute('aria-current')
      }
    }
  }

  document.addEventListener('scroll', update, { passive: true })
  update()
}

async function writeToClipboard(text: string): Promise<boolean> {
  try {
    // Only available over HTTPS/localhost.
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Permission denied or the document was not focused — fall through.
  }

  // Fallback for insecure origins and older browsers.
  try {
    let area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    let ok = document.execCommand('copy')
    document.body.removeChild(area)
    return ok
  } catch {
    return false
  }
}

function initCopyButtons(): void {
  let timers = new WeakMap<HTMLElement, number>()

  document.addEventListener('click', (event) => {
    let button = closest(event.target, '[data-copy]')
    if (!button) return

    let code = button.closest('.code-block')?.querySelector('code')
    if (!code) return

    void writeToClipboard(code.textContent ?? '').then((ok) => {
      let idle = button.querySelector<HTMLElement>('[data-copy-idle]')
      let done = button.querySelector<HTMLElement>('[data-copy-done]')
      if (!idle || !done) return

      done.textContent = ok ? done.textContent : 'Gagal menyalin'

      idle.classList.add('hidden')
      idle.classList.remove('contents')
      done.classList.remove('hidden')
      done.classList.add('contents')
      button.setAttribute('data-copied', '')

      // Restart the timer if the button is clicked again mid-countdown.
      window.clearTimeout(timers.get(button))
      timers.set(
        button,
        window.setTimeout(() => {
          idle.classList.remove('hidden')
          idle.classList.add('contents')
          done.classList.add('hidden')
          done.classList.remove('contents')
          button.removeAttribute('data-copied')
        }, 2000),
      )
    })
  })
}


function normalize(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
}

// Filters the post index as you type. Rows carry a lowercase `data-search`.
function initIndexSearch(): void {
  // The search box only makes sense with JavaScript, so it ships hidden.
  for (let wrap of document.querySelectorAll<HTMLElement>('[data-index-search-wrap]')) wrap.hidden = false

  document.addEventListener('input', (event) => {
    let input = event.target
    if (!(input instanceof HTMLInputElement) || !input.hasAttribute('data-index-search')) return

    let index = document.querySelector<HTMLElement>('[data-index]')
    if (!index) return

    let tokens = normalize(input.value).split(/\s+/).filter(Boolean)
    let visible = 0

    for (let row of index.querySelectorAll<HTMLElement>('[data-row]')) {
      let haystack = normalize(row.dataset.search ?? '')
      let match = tokens.every((token) => haystack.includes(token))
      row.hidden = !match
      if (match) visible += 1
    }

    for (let year of index.querySelectorAll<HTMLElement>('[data-year]')) {
      year.hidden = !year.querySelector('[data-row]:not([hidden])')
      let shown = year.querySelectorAll('[data-row]:not([hidden])').length
      let label = year.querySelector<HTMLElement>('[data-year-count]')
      if (label) label.textContent = `${shown} catatan`
    }

    index.querySelector<HTMLElement>('[data-index-empty]')!.hidden = visible > 0

    let count = document.querySelector<HTMLElement>('[data-index-count]')
    if (count) {
      count.dataset.original ??= count.textContent ?? ''
      count.textContent = tokens.length > 0 ? `${visible} catatan cocok` : count.dataset.original
    }
  })
}

export function initApp(): void {
  initIndexSearch()
  initDialogs()
  initTableOfContents()
  initCopyButtons()
}
