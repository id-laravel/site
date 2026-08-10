import type { Handle } from 'remix/ui'
import type { RemixNode } from 'remix/ui'

import { Button } from '../button.tsx'
import { OTPInput, TextInput } from '../input.tsx'
import { Logo } from '../logo.tsx'

function AuthLayout(handle: Handle<{ children: RemixNode }>) {
  return () => {
  let { children } = handle.props

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-xs">
        <div className="flex justify-center">
          <a href="/" aria-label="Compass">
            <Logo className="h-6 fill-gray-950 dark:fill-white" />
          </a>
        </div>
        <div className="mt-10">{children}</div>
      </div>
    </div>
  )
}
}

export function LoginPage() {
  return () => {

  return (
    <AuthLayout>
      <h1 className="sr-only">Login</h1>
      <form action="/otp">
        <div>
          <label
            htmlFor="email"
            className="block w-full text-sm/7 font-medium text-gray-950 dark:text-white"
          >
            Email
          </label>
          <TextInput type="email" id="email" name="email" required className="mt-2" />
        </div>
        <Button type="submit" className="mt-6 w-full">
          Send one-time password
        </Button>
      </form>
    </AuthLayout>
  )
}
}

export function OtpPage() {
  return () => {

  return (
    <AuthLayout>
      <h1 className="sr-only">Enter one-time password</h1>
      <p className="text-center text-sm/7 text-gray-950 dark:text-white">
        A 6-digit verification code has been sent to{' '}
        <span className="font-semibold">adam@example.com</span>.
      </p>
      <form action="/" className="mt-6">
        <OTPInput maxLength={6} />
        <p className="mt-6 text-center text-sm/7 text-gray-600 dark:text-gray-400">
          {"Didn't receive a code? "}
          <button
            type="button"
            className="font-semibold text-gray-950 underline decoration-gray-950/25 underline-offset-2 hover:decoration-gray-950/50 dark:text-white dark:decoration-white/25 dark:hover:decoration-white/50"
          >
            Request new code
          </button>
        </p>
        <Button type="submit" className="mt-6 w-full">
          Verify
        </Button>
      </form>
      <p className="mt-6 text-center text-sm/7 dark:text-gray-400">
        <a href="/login" className="font-semibold text-gray-950 dark:text-white">
          Use a different email
        </a>
      </p>
    </AuthLayout>
  )
}
}
