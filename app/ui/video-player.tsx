import type { Handle } from 'remix/ui'
import { PlayIcon } from './icons.tsx'

function formatTime(seconds: number): string {
  let h = Math.floor(seconds / 3600)
  let m = Math.floor((seconds % 3600) / 60)
  let s = Math.floor(seconds % 60)

  return h > 0
    ? `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
    : `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

export function Video(handle: Handle<{
  id?: string
  src: string
  poster?: string
  className?: string
}>) {
  return () => {
  let {
  id,
  src,
  poster,
  className,
} = handle.props

  return (
    <div
      className={`${className ? className + ' ' : ''}group aspect-video w-full rounded-2xl bg-gray-950 dark:bg-gray-900`}
    >
      <video
        id={id}
        src={src}
        poster={poster || undefined}
        preload="metadata"
        controls
        className="aspect-video w-full rounded-2xl"
      />
    </div>
  )
}
}

// `data-timestamp` / `data-video` are handled by initTimestampButtons in app.ts.
export function TimestampButton(handle: Handle<{
  start: number
  videoId: string
  className?: string
}>) {
  return () => {
  let {
  start,
  videoId,
  className,
} = handle.props

  return (
    <button
      type="button"
      data-timestamp={start}
      data-video={videoId}
      className={`${className ? className + ' ' : ''}inline-flex items-center gap-x-2 rounded-md bg-gray-950/5 px-1.5 font-mono text-xs/6 text-gray-700 hover:bg-gray-950/10 dark:bg-white/5 dark:text-gray-400`}
    >
      <PlayIcon className="fill-gray-950 dark:fill-white" />
      {formatTime(start)}
    </button>
  )
}
}
