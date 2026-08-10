import type { Handle } from 'remix/ui'
export function formatVideoDuration(seconds: number): string {
  let h = Math.floor(seconds / 3600)
  let m = Math.floor((seconds % 3600) / 60)
  let s = seconds % 60

  return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

export function VideoCard(handle: Handle<{
  url: string
  target?: string
  thumbnailUrl: string
  videoUrl?: string
  duration: number
  title: string
  subtitle: string
}>) {
  return () => {
  let {
  url,
  target,
  thumbnailUrl,
  videoUrl,
  duration,
  title,
  subtitle,
} = handle.props

  return (
    <a href={url} target={target}>
      {videoUrl ? (
        // `data-video-card` lets app.ts reset the preview when the pointer leaves.
        <div data-video-card className="group relative">
          <img
            src={thumbnailUrl}
            width={400}
            height={225}
            alt=""
            className="aspect-video w-full rounded-lg bg-gray-950 object-cover group-hover:hidden dark:bg-gray-900"
          />
          <video
            src={videoUrl}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            className="hidden aspect-video w-full rounded-lg bg-gray-950 object-cover group-hover:block dark:bg-gray-900"
          />
          <div className="absolute right-3 bottom-3 rounded-sm bg-gray-950/50 p-1 text-xs/3 font-semibold text-white">
            {formatVideoDuration(duration)}
          </div>
        </div>
      ) : (
        <div className="relative">
          <img
            src={thumbnailUrl}
            width={400}
            height={225}
            alt=""
            className="aspect-video w-full rounded-lg bg-gray-950 object-cover dark:bg-gray-900"
          />
          <div className="absolute right-3 bottom-3 rounded-sm bg-gray-950/50 p-1 text-xs/3 font-semibold text-white">
            {formatVideoDuration(duration)}
          </div>
        </div>
      )}
      <p className="mt-4 text-sm/6 font-semibold text-gray-950 dark:text-white">{title}</p>
      <p className="text-sm/6 text-gray-600 dark:text-gray-400">{subtitle}</p>
    </a>
  )
}
}
