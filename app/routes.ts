import { get, route } from 'remix/routes'

export const routes = route({
  assets: get('/assets/*path'),
  home: '/',
  login: '/login',
  otp: '/otp',
  interviews: '/interviews',
  interview: get('/interviews/:slug'),
  resources: '/resources',
  // Keep the catch-all lesson route last so specific paths win.
  lesson: get('/:slug'),
})
