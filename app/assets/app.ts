// Vanilla client behaviors replacing the Headless UI / React hook logic from
// the Next.js template. Everything uses event delegation on `document` so it
// keeps working across SPA navigations (the DOM is swapped, listeners stay).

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

function initSidebarToggle(): void {
  document.addEventListener('click', (event) => {
    let button = closest(event.target, '[data-sidebar-toggle]')
    if (!button) return

    let root = document.querySelector<HTMLElement>('[data-sidebar-root]')
    if (!root) return

    if (root.hasAttribute('data-sidebar-collapsed')) {
      root.removeAttribute('data-sidebar-collapsed')
    } else {
      root.setAttribute('data-sidebar-collapsed', '')
    }
  })
}

function initDropdowns(): void {
  document.addEventListener('click', (event) => {
    let button = closest(event.target, '[data-dropdown-button]')

    if (button) {
      let menu = button.parentElement?.querySelector<HTMLElement>('[data-dropdown-menu]')
      menu?.classList.toggle('hidden')
      return
    }

    // Any other click closes open dropdowns.
    for (let menu of document.querySelectorAll<HTMLElement>('[data-dropdown-menu]:not(.hidden)')) {
      menu.classList.add('hidden')
    }
  })
}

function initTimestampButtons(): void {
  document.addEventListener('click', (event) => {
    let button = closest(event.target, '[data-timestamp]')
    if (!button) return

    let video = document.getElementById(button.dataset.video || 'video')
    if (video instanceof HTMLVideoElement) {
      video.currentTime = Number(button.dataset.timestamp)
      void video.play()
    }
  })
}

function initVideoCards(): void {
  // Reset preview videos when the pointer leaves the card.
  document.addEventListener(
    'pointerleave',
    (event) => {
      let card = event.target instanceof HTMLElement ? event.target : null
      if (!card?.hasAttribute?.('data-video-card')) return
      let video = card.querySelector('video')
      if (video) video.currentTime = 0
    },
    true,
  )
}

function initTableOfContents(): void {
  function update(): void {
    let toc = document.querySelector<HTMLElement>('[data-toc]')
    let content = document.getElementById('content')
    if (!toc || !content) return

    let headings = Array.from(content.querySelectorAll<HTMLElement>('h2[id], h3[id]'))
    let active: string | null = null
    for (let heading of headings) {
      if (heading.getBoundingClientRect().top <= 80) active = heading.id
    }
    if (!active && headings.length > 0) active = headings[0].id

    for (let link of toc.querySelectorAll<HTMLElement>('a[href^="#"]')) {
      let isActive = link.getAttribute('href') === `#${active}`
      if (isActive) {
        link.setAttribute('aria-current', 'location')
      } else {
        link.removeAttribute('aria-current')
      }
    }
  }

  document.addEventListener('scroll', update, { passive: true })
  update()
}

function initOtpInput(): void {
  document.addEventListener('click', (event) => {
    let container = closest(event.target, '[data-otp]')
    if (container) container.querySelector('input')?.focus()
  })

  document.addEventListener('input', (event) => {
    let input = event.target
    if (!(input instanceof HTMLInputElement)) return
    let container = input.closest<HTMLElement>('[data-otp]')
    if (!container) return

    input.value = input.value.replace(/\D/g, '').slice(0, 6)

    let slots = container.querySelectorAll<HTMLElement>('[data-otp-slot]')
    slots.forEach((slot, index) => {
      let char = input.value[index] ?? ''
      let charEl = slot.querySelector<HTMLElement>('[data-otp-char]')
      if (charEl) charEl.textContent = char
      if (index === input.value.length && document.activeElement === input) {
        slot.setAttribute('data-active', '')
      } else {
        slot.removeAttribute('data-active')
      }
    })
  })
}

export function initApp(): void {
  initDialogs()
  initSidebarToggle()
  initDropdowns()
  initTimestampButtons()
  initVideoCards()
  initTableOfContents()
  initOtpInput()
}
