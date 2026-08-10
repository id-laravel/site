import type { Handle } from 'remix/ui'
// All Compass SVG icons in one module. Ported from src/icons/*.tsx — the
// original per-file React components collapsed into plain functions that
// return JSX (no props spreading of React-specific types needed).

function cx(...classes: (string | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function CopyIcon(handle: Handle<{ className?: string }>) {
  return () => {
    let { className } = handle.props

    return (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        aria-hidden="true"
        className={cx(className, 'h-3.5 shrink-0')}
      >
        <rect x="5.5" y="5.5" width="9" height="9" rx="1.75" />
        <path d="M10.5 3.25A1.75 1.75 0 0 0 8.75 1.5h-5A2.25 2.25 0 0 0 1.5 3.75v5c0 .966.784 1.75 1.75 1.75" />
      </svg>
    )
  }
}

export function CheckIcon(handle: Handle<{ className?: string }>) {
  return () => {
    let { className } = handle.props

    return (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={cx(className, 'h-3.5 shrink-0')}
      >
        <path d="m3 8.5 3.5 3.5L13 4.5" />
      </svg>
    )
  }
}

export function ArticleIcon(handle: Handle<{ className?: string }>) {
  return () => {
  let { className } = handle.props

  return (
    <svg viewBox="0 0 16 16" fill="none" className={cx(className, 'h-4 shrink-0')}>
      <path
        fill="none"
        d="M1.5 2.5C1.5 1.39543 2.39543 0.5 3.5 0.5H12.5C13.6046 0.5 14.5 1.39543 14.5 2.5V13.5C14.5 14.6046 13.6046 15.5 12.5 15.5H3.5C2.39543 15.5 1.5 14.6046 1.5 13.5V2.5Z"
      />
      <rect stroke="none" x="4" y="3" width="8" height="1" />
      <rect stroke="none" x="4" y="6" width="7" height="1" />
      <rect stroke="none" x="4" y="9" width="8" height="1" />
      <rect stroke="none" x="4" y="12" width="7" height="1" />
    </svg>
  )
}
}

export function BookIcon(handle: Handle<{ className?: string }>) {
  return () => {
  let { className } = handle.props

  return (
    <svg viewBox="0 0 16 16" fill="none" className={cx(className, 'h-4 shrink-0')}>
      <path
        d="M13.5 12.5V.5H4.5M13.5 12.5l-.26.39c-.45.67-.45 1.48 0 2.15l.26.46H4c-.83 0-1.5-.67-1.5-1.5v0M13.5 12.5H4.5M2.5 14V2.5C2.5 1.4 3.4.5 4.5.5v0M2.5 14c0-.83.67-1.5 1.5-1.5h.5M4.5.5v12"
        strokeLinejoin="round"
      />
    </svg>
  )
}
}

export function CheckmarkIcon(handle: Handle<{ className?: string }>) {
  return () => {
  let { className } = handle.props

  return (
    <svg viewBox="0 0 16 16" fill="none" className={cx(className, 'h-4 shrink-0')}>
      <circle fill="none" cx="8" cy="8" r="7.5" />
      <path
        stroke="none"
        d="M10.0715 5.24298C10.2135 5.00628 10.5203 4.92926 10.757 5.0711C10.9937 5.21312 11.0708 5.5199 10.9289 5.75665L7.92892 10.7566C7.84978 10.8885 7.71436 10.977 7.56173 10.9959C7.40892 11.0147 7.25556 10.9622 7.14669 10.8533L5.14669 8.85333L5.08224 8.7752C4.95407 8.58112 4.97583 8.31716 5.14669 8.1463C5.31756 7.97543 5.58152 7.95368 5.7756 8.08184L5.85372 8.1463L7.4006 9.69317L10.0715 5.24298Z"
      />
    </svg>
  )
}
}

export function ChevronDownIcon(handle: Handle<{ className?: string }>) {
  return () => {
  let { className } = handle.props

  return (
    <svg viewBox="0 0 8 4" fill="none" className={cx(className, 'h-1 shrink-0')}>
      <path fill="none" d="M1 0.5L4 3.5L7 0.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
}

export function ChevronRightIcon(handle: Handle<{ className?: string }>) {
  return () => {
  let { className } = handle.props

  return (
    <svg viewBox="0 0 5 8" fill="none" className={cx(className, 'h-2 shrink-0')}>
      <path d="M1 7.5L4 4.5L1 1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
}

export function CirclePlayIcon(handle: Handle<{ className?: string }>) {
  return () => {
  let { className } = handle.props

  return (
    <svg viewBox="0 0 16 16" fill="none" className={cx(className, 'h-4 shrink-0')}>
      <circle fill="none" cx="8" cy="8" r="7.5" />
      <path
        stroke="none"
        d="M10.25 7.56699C10.5833 7.75944 10.5833 8.24056 10.25 8.43301L7.25 10.1651C6.91667 10.3575 6.5 10.117 6.5 9.73205L6.5 6.26795C6.5 5.88305 6.91667 5.64249 7.25 5.83494L10.25 7.56699Z"
      />
    </svg>
  )
}
}

export function ClockIcon(handle: Handle<{ className?: string }>) {
  return () => {
  let { className } = handle.props

  return (
    <svg viewBox="0 0 16 16" fill="none" className={cx(className, 'h-4 shrink-0')}>
      <circle cx="8" cy="8" r="7.5" />
      <path d="M8 4V8H12" />
    </svg>
  )
}
}

export function CloseIcon(handle: Handle<{ className?: string }>) {
  return () => {
  let { className } = handle.props

  return (
    <svg viewBox="0 0 16 16" fill="none" className={cx(className, 'h-4 shrink-0')}>
      <path d="M5 5L11 11M11 5L5 11" strokeLinecap="square" />
    </svg>
  )
}
}

export function LessonsIcon(handle: Handle<{ className?: string }>) {
  return () => {
  let { className } = handle.props

  return (
    <svg viewBox="0 0 16 16" fill="none" className={cx(className, 'h-4 shrink-0')}>
      <path d="M10.5 4.5H6.5c-.55 0-1 .45-1 1v6m4-7h3c.55 0 1 .45 1 1v9c0 .55-.45 1-1 1H6.5c-.55 0-1-.45-1-1v-3m4-7V1.5c0-.55-.45-1-1-1h-7c-.55 0-1 .45-1 1v9c0 .55.45 1 1 1h3" />
    </svg>
  )
}
}

export function MenuIcon(handle: Handle<{ className?: string }>) {
  return () => {
  let { className } = handle.props

  return (
    <svg viewBox="0 0 16 16" fill="none" className={cx(className, 'h-4 shrink-0')}>
      <circle cx="8" cy="3" r="1" />
      <circle cx="8" cy="8" r="1" />
      <circle cx="8" cy="13" r="1" />
    </svg>
  )
}
}

export function PlayIcon(handle: Handle<{ className?: string }>) {
  return () => {
  let { className } = handle.props

  return (
    <svg viewBox="0 0 8 8" fill="none" className={cx(className, 'h-2 shrink-0')}>
      <path d="M7.25 3.567a.5.5 0 0 1 0 .866L2.75 7.031a.5.5 0 0 1-.75-.433V1.402a.5.5 0 0 1 .75-.433l4.5 2.598Z" />
    </svg>
  )
}
}

export function SidebarIcon(handle: Handle<{ className?: string }>) {
  return () => {
  let { className } = handle.props

  return (
    <svg viewBox="0 0 16 14" fill="none" className={cx(className, 'h-3.5 shrink-0')}>
      <path d="M5.5 0.5H2.5C1.39543 0.5 0.5 1.39543 0.5 2.5V11.5C0.5 12.6046 1.39543 13.5 2.5 13.5H5.5M5.5 0.5H13.5C14.6046 0.5 15.5 1.39543 15.5 2.5V11.5C15.5 12.6046 14.6046 13.5 13.5 13.5H5.5M5.5 0.5V13.5" />
    </svg>
  )
}
}
