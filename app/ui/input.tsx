import type { Handle } from 'remix/ui'
import { cx } from '../lib/cx.ts'

export function TextInput(handle: Handle<{
  className?: string
  type?: string
  id?: string
  name?: string
  required?: boolean
}>) {
  return () => {
  let {
  className,
  type = 'text',
  id,
  name,
  required,
} = handle.props

  return (
    <input
      type={type as 'text'}
      id={id}
      name={name}
      required={required}
      className={cx(
        className,
        'block w-full rounded-lg bg-white px-3 py-1.5',
        'text-base/6 text-gray-950 sm:text-sm/6 dark:text-white',
        'outline -outline-offset-1 outline-gray-950/15 focus:outline-2 focus:outline-blue-500 dark:bg-white/10 dark:outline-white/15',
      )}
    />
  )
}
}

// Server-rendered OTP input. The real (invisible) input drives the visual
// slots via initOtpInput in app.ts using the data-otp hooks.
export function OTPInput(handle: Handle<{ className?: string; maxLength: number }>) {
  return () => {
  let { className, maxLength } = handle.props

  return (
    <div data-otp className={cx(className, 'relative')}>
      <input
        required
        name="otp"
        inputMode="numeric"
        autoComplete="one-time-code"
        spellCheck={false}
        maxLength={maxLength}
        pattern="\d+"
        className="absolute inset-0 z-20 h-full w-full cursor-default opacity-0"
      />
      <div className="isolate flex w-full justify-center">
        {Array.from({ length: maxLength }, (_, index) => (
          <div
            key={index}
            data-otp-slot
            className={cx(
              'relative flex h-16 w-14 items-center justify-center bg-white dark:text-white',
              'text-2xl/7 text-gray-950 dark:bg-white/10',
              'border-y border-r border-gray-950/15 first:rounded-l-md first:border-l last:rounded-r-md dark:border-white/15',
              'data-active:z-10 data-active:outline-3 data-active:-outline-offset-1 data-active:outline-blue-500',
            )}
          >
            <span data-otp-char />
          </div>
        ))}
      </div>
    </div>
  )
}
}
