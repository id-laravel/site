import * as fs from 'node:fs/promises'
import * as path from 'node:path'

// Minimal markdown parser covering the syntax used by the Compass lesson MDX
// files: headings, paragraphs, ordered/unordered lists, fenced code blocks,
// images (with `|WxH` size hints and `{scheme}` light/dark placeholders),
// links, bold, italic and inline code. The full text content is preserved.

export type InlineNode =
  | { type: 'text'; value: string }
  | { type: 'strong'; children: InlineNode[] }
  | { type: 'em'; children: InlineNode[] }
  | { type: 'code'; value: string }
  | { type: 'link'; href: string; children: InlineNode[] }

export type BlockNode =
  | { type: 'heading'; level: number; id: string; children: InlineNode[] }
  | { type: 'paragraph'; children: InlineNode[] }
  | { type: 'list'; ordered: boolean; items: InlineNode[][] }
  | { type: 'codeBlock'; lang: string; code: string }
  | { type: 'image'; alt: string; src: string; width?: number; height?: number }

export type Heading = { id: string; text: string; level: number }

function generateId(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
}

export function parseInline(text: string): InlineNode[] {
  let nodes: InlineNode[] = []
  let remaining = text

  const pattern =
    /(\*\*(?<strong>[^*]+)\*\*)|(_(?<em>[^_]+)_)|(`(?<code>[^`]+)`)|(\[(?<label>[^\]]+)\]\((?<href>[^)]+)\))/

  while (remaining.length > 0) {
    let match = remaining.match(pattern)
    if (!match || match.index === undefined) {
      nodes.push({ type: 'text', value: remaining })
      break
    }

    if (match.index > 0) {
      nodes.push({ type: 'text', value: remaining.slice(0, match.index) })
    }

    let groups = match.groups!
    if (groups.strong !== undefined) {
      nodes.push({ type: 'strong', children: parseInline(groups.strong) })
    } else if (groups.em !== undefined) {
      nodes.push({ type: 'em', children: parseInline(groups.em) })
    } else if (groups.code !== undefined) {
      nodes.push({ type: 'code', value: groups.code })
    } else if (groups.label !== undefined) {
      nodes.push({ type: 'link', href: groups.href!, children: parseInline(groups.label) })
    }

    remaining = remaining.slice(match.index + match[0].length)
  }

  return nodes
}

function inlineText(nodes: InlineNode[]): string {
  return nodes
    .map((node) => {
      if (node.type === 'text' || node.type === 'code') return node.value
      return inlineText(node.children)
    })
    .join('')
}

export function parseMarkdown(source: string): BlockNode[] {
  let lines = source.replace(/\r\n/g, '\n').split('\n')
  let blocks: BlockNode[] = []
  let index = 0

  while (index < lines.length) {
    let line = lines[index]!

    if (line.trim().length === 0) {
      index++
      continue
    }

    // Fenced code block
    let fence = line.match(/^```(\w*)/)
    if (fence) {
      let lang = fence[1] ?? ''
      let code: string[] = []
      index++
      while (index < lines.length && !lines[index]!.startsWith('```')) {
        code.push(lines[index]!)
        index++
      }
      index++ // closing fence
      blocks.push({ type: 'codeBlock', lang, code: code.join('\n') })
      continue
    }

    // Heading
    let heading = line.match(/^(#{1,6})\s+(.*)$/)
    if (heading) {
      let children = parseInline(heading[2]!)
      blocks.push({
        type: 'heading',
        level: heading[1]!.length,
        id: generateId(inlineText(children)),
        children,
      })
      index++
      continue
    }

    // Image (block-level, own line)
    let image = line.match(/^!\[([^\]]*)\]\(([^)]+)\)\s*$/)
    if (image) {
      let alt = image[1]!
      let src = image[2]!
      let width: number | undefined
      let height: number | undefined
      let sizeMatch = alt.match(/^([^|]*)\|(\d+)x(\d+)$/)
      if (sizeMatch) {
        alt = sizeMatch[1]!
        width = Number(sizeMatch[2])
        height = Number(sizeMatch[3])
      }
      blocks.push({ type: 'image', alt, src, width, height })
      index++
      continue
    }

    // Lists
    let ordered = /^\d+\.\s+/.test(line)
    let unordered = /^[-*]\s+/.test(line)
    if (ordered || unordered) {
      let items: InlineNode[][] = []
      while (index < lines.length) {
        let itemLine = lines[index]!
        let itemMatch = ordered
          ? itemLine.match(/^\d+\.\s+(.*)$/)
          : itemLine.match(/^[-*]\s+(.*)$/)
        if (!itemMatch) break

        // Collect continuation lines (indented or immediately following text)
        let text = itemMatch[1]!
        index++
        while (
          index < lines.length &&
          lines[index]!.trim().length > 0 &&
          !/^\d+\.\s+/.test(lines[index]!) &&
          !/^[-*]\s+/.test(lines[index]!) &&
          !/^#{1,6}\s/.test(lines[index]!)
        ) {
          text += ' ' + lines[index]!.trim()
          index++
        }
        items.push(parseInline(text))
        // Skip blank lines between loose list items.
        while (
          index < lines.length &&
          lines[index]!.trim().length === 0 &&
          index + 1 < lines.length &&
          (/^\d+\.\s+/.test(lines[index + 1]!) || /^[-*]\s+/.test(lines[index + 1]!))
        ) {
          index++
        }
      }
      blocks.push({ type: 'list', ordered, items })
      continue
    }

    // Paragraph (consume until blank line)
    let paragraph: string[] = [line]
    index++
    while (
      index < lines.length &&
      lines[index]!.trim().length > 0 &&
      !/^#{1,6}\s/.test(lines[index]!) &&
      !/^```/.test(lines[index]!) &&
      !/^!\[/.test(lines[index]!) &&
      !/^\d+\.\s+/.test(lines[index]!) &&
      !/^[-*]\s+/.test(lines[index]!)
    ) {
      paragraph.push(lines[index]!)
      index++
    }
    blocks.push({ type: 'paragraph', children: parseInline(paragraph.join(' ')) })
  }

  return blocks
}

export function getHeadings(blocks: BlockNode[]): Heading[] {
  return blocks
    .filter((block) => block.type === 'heading' && (block.level === 2 || block.level === 3))
    .map((block) => {
      let heading = block as Extract<BlockNode, { type: 'heading' }>
      return { id: heading.id, text: inlineText(heading.children), level: heading.level }
    })
}

export async function loadLessonContent(slug: string): Promise<BlockNode[] | null> {
  let filePath = path.join(process.cwd(), 'app/data/lessons', `${slug}.mdx`)
  try {
    let source = await fs.readFile(filePath, 'utf-8')
    return parseMarkdown(source)
  } catch {
    return null
  }
}
