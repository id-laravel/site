// Minimal WebVTT parser replacing the `node-webvtt` dependency. Handles the
// subset used by the Compass interview transcripts: cue timings plus
// `<v Speaker>` voice tags.

export type TranscriptCue = {
  start: number
  end: number
  speaker: string | undefined
  text: string[]
}

function parseTimestamp(value: string): number {
  let parts = value.trim().split(':')
  let seconds = 0
  for (let part of parts) {
    seconds = seconds * 60 + Number.parseFloat(part.replace(',', '.'))
  }
  return seconds
}

export function parseVtt(input: string): TranscriptCue[] {
  let cues: TranscriptCue[] = []
  let blocks = input.replace(/\r\n/g, '\n').split(/\n\n+/)

  for (let block of blocks) {
    let lines = block.split('\n').filter((line) => line.length > 0)
    let timingIndex = lines.findIndex((line) => line.includes('-->'))
    if (timingIndex === -1) continue

    let [startRaw, endRaw] = lines[timingIndex]!.split('-->')
    if (!startRaw || !endRaw) continue

    let text = lines.slice(timingIndex + 1).join('\n')
    let speaker = text.match(/<v (.*?)>/)?.[1]
    let textWithoutSpeaker = text.replace(/<v (.*?)>/, '').split('\n')

    cues.push({
      start: parseTimestamp(startRaw),
      end: parseTimestamp(endRaw.split(' ')[0]!),
      speaker,
      text: textWithoutSpeaker,
    })
  }

  return cues
}
