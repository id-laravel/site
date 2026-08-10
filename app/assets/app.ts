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

export function initApp(): void {
  initDialogs()
  initTableOfContents()
}
