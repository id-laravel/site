// Markdown parser for the migrated ID Laravel archive. The articles were
// authored between 2013 and 2023 for a Jigsaw site, so they mix modern fenced
// code with classic tab/4-space indented code, pipe tables, blockquotes,
// nested lists and a small amount of inline HTML (figures, YouTube embeds).
//
// Raw HTML is parsed into structured nodes against a tag allowlist rather than
// injected as a string, so untrusted markup can never reach the DOM.

export type InlineNode =
  | { type: 'text'; value: string }
  | { type: 'strong'; children: InlineNode[] }
  | { type: 'em'; children: InlineNode[] }
  | { type: 'del'; children: InlineNode[] }
  | { type: 'code'; value: string }
  | { type: 'break' }
  | { type: 'link'; href: string; title?: string; children: InlineNode[] }
  | { type: 'image'; alt: string; src: string; title?: string; missing?: boolean }

export type TableCell = { children: InlineNode[]; align?: 'left' | 'center' | 'right' }

export type ListItem = { children: BlockNode[] }

export type BlockNode =
  | { type: 'heading'; level: number; id: string; children: InlineNode[] }
  | { type: 'paragraph'; children: InlineNode[] }
  | { type: 'list'; ordered: boolean; items: ListItem[] }
  | { type: 'codeBlock'; lang: string; code: string }
  | { type: 'image'; alt: string; src: string; title?: string; missing?: boolean }
  | { type: 'blockquote'; children: BlockNode[] }
  | { type: 'table'; head: TableCell[]; rows: TableCell[][] }
  | { type: 'thematicBreak' }
  | { type: 'figure'; children: BlockNode[]; caption: InlineNode[] | null }
  | { type: 'embed'; src: string; title?: string }

export type Heading = { id: string; text: string; level: number }

const MISSING_PREFIX = 'missing://'

/** Only these hosts may be framed; anything else is dropped. */
const EMBED_HOSTS = ['www.youtube.com', 'youtube.com', 'player.vimeo.com', 'www.slideshare.net']

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[`*_~]/g, '')
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') || 'bagian'
  )
}

function safeUrl(url: string): string | null {
  let trimmed = url.trim()
  // Block javascript:/data: and other script-bearing schemes.
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) {
    let scheme = trimmed.slice(0, trimmed.indexOf(':')).toLowerCase()
    if (!['http', 'https', 'mailto', 'missing'].includes(scheme)) return null
  }
  return trimmed
}

function makeImage(alt: string, rawSrc: string, title?: string): Extract<BlockNode, { type: 'image' }> {
  let src = safeUrl(rawSrc) ?? ''
  let missing = src.startsWith(MISSING_PREFIX)
  return { type: 'image', alt, src: missing ? src.slice(MISSING_PREFIX.length) : src, title, missing }
}

// ---------------------------------------------------------------------------
// Inline parsing
// ---------------------------------------------------------------------------

const INLINE_PATTERN = new RegExp(
  [
    '(?<imageMd>!\\[(?<alt>[^\\]]*)\\]\\((?<isrc>[^)\\s]+)(?:\\s+"(?<ititle>[^"]*)")?\\))',
    '(?<linkMd>\\[(?<label>[^\\]]+)\\]\\((?<href>[^)\\s]+)(?:\\s+"(?<ltitle>[^"]*)")?\\))',
    '(?<codeMd>`(?<code>[^`]+)`)',
    '(?<strongMd>\\*\\*(?<strong>[\\s\\S]+?)\\*\\*)',
    '(?<emMd>(?<!\\w)[*_](?<em>[^*_\\n]+)[*_](?!\\w))',
    '(?<autolink><(?<auto>https?://[^>\\s]+)>)',
    '(?<brTag><br\\s*/?>)',
    '(?<boldTag><(?:b|strong)>(?<bold>[\\s\\S]*?)</(?:b|strong)>)',
    '(?<italTag><(?:i|em)>(?<ital>[\\s\\S]*?)</(?:i|em)>)',
    '(?<delTag><(?:del|s|strike)>(?<del>[\\s\\S]*?)</(?:del|s|strike)>)',
    '(?<codeTag><code>(?<codeHtml>[\\s\\S]*?)</code>)',
    '(?<imgTag><img[^>]*?src=["\'](?<htmlSrc>[^"\']+)["\'][^>]*?>)',
    '(?<aTag><a[^>]*?href=["\'](?<aHref>[^"\']+)["\'][^>]*?>(?<aText>[\\s\\S]*?)</a>)',
  ].join('|'),
)

function decodeEntities(text: string): string {
  return text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
}

/** Strip any tag we do not model, so stray markup never renders as text. */
function stripUnknownTags(text: string): string {
  return text.replace(/<\/?(?:p|div|span|font|small|center|figure|figcaption)\b[^>]*>/gi, '')
}

export function parseInline(text: string): InlineNode[] {
  let nodes: InlineNode[] = []
  let remaining = text

  while (remaining.length > 0) {
    let match = remaining.match(INLINE_PATTERN)

    if (!match || match.index === undefined) {
      pushText(nodes, remaining)
      break
    }

    if (match.index > 0) pushText(nodes, remaining.slice(0, match.index))

    let g = match.groups!

    if (g.imageMd !== undefined) {
      let image = makeImage(g.alt ?? '', g.isrc!, g.ititle)
      nodes.push({ type: 'image', alt: image.alt, src: image.src, title: image.title, missing: image.missing })
    } else if (g.linkMd !== undefined) {
      let href = safeUrl(g.href!)
      if (href) nodes.push({ type: 'link', href, title: g.ltitle, children: parseInline(g.label!) })
      else pushText(nodes, g.label!)
    } else if (g.codeMd !== undefined) {
      nodes.push({ type: 'code', value: g.code! })
    } else if (g.strongMd !== undefined) {
      nodes.push({ type: 'strong', children: parseInline(g.strong!) })
    } else if (g.emMd !== undefined) {
      nodes.push({ type: 'em', children: parseInline(g.em!) })
    } else if (g.autolink !== undefined) {
      nodes.push({ type: 'link', href: g.auto!, children: [{ type: 'text', value: g.auto! }] })
    } else if (g.brTag !== undefined) {
      nodes.push({ type: 'break' })
    } else if (g.boldTag !== undefined) {
      nodes.push({ type: 'strong', children: parseInline(g.bold!) })
    } else if (g.italTag !== undefined) {
      nodes.push({ type: 'em', children: parseInline(g.ital!) })
    } else if (g.delTag !== undefined) {
      nodes.push({ type: 'del', children: parseInline(g.del!) })
    } else if (g.codeTag !== undefined) {
      nodes.push({ type: 'code', value: decodeEntities(g.codeHtml!) })
    } else if (g.imgTag !== undefined) {
      let alt = g.imgTag.match(/alt=["']([^"']*)["']/)?.[1] ?? ''
      let image = makeImage(alt, g.htmlSrc!)
      nodes.push({ type: 'image', alt: image.alt, src: image.src, missing: image.missing })
    } else if (g.aTag !== undefined) {
      let href = safeUrl(g.aHref!)
      if (href) nodes.push({ type: 'link', href, children: parseInline(g.aText!) })
      else pushText(nodes, g.aText!)
    }

    remaining = remaining.slice(match.index + match[0].length)
  }

  return nodes
}

function pushText(nodes: InlineNode[], raw: string) {
  let value = decodeEntities(stripUnknownTags(raw))
  if (value.length > 0) nodes.push({ type: 'text', value })
}

function inlineText(nodes: InlineNode[]): string {
  return nodes
    .map((node) => {
      if (node.type === 'text' || node.type === 'code') return node.value
      if (node.type === 'image' || node.type === 'break') return ''
      return inlineText(node.children)
    })
    .join('')
}

// ---------------------------------------------------------------------------
// Block parsing
// ---------------------------------------------------------------------------

const BULLET = /^(\s*)([-*+])\s+(.*)$/
const ORDERED = /^(\s*)(\d+)[.)]\s+(.*)$/
const HEADING = /^(#{1,6})\s+(.*)$/
const FENCE = /^\s*```+\s*(\S*)/
const THEMATIC = /^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/
const INDENTED = /^(?:\t| {4})(.*)$/
const HTML_BLOCK_START = /^\s*<(figure|iframe|table|p|div|ul|ol|pre|blockquote)\b/i

function isBlockStart(line: string): boolean {
  return (
    line.trim().length === 0 ||
    HEADING.test(line) ||
    FENCE.test(line) ||
    THEMATIC.test(line) ||
    BULLET.test(line) ||
    ORDERED.test(line) ||
    HTML_BLOCK_START.test(line) ||
    line.startsWith('>')
  )
}

function parseBlocks(lines: string[]): BlockNode[] {
  let blocks: BlockNode[] = []
  let i = 0

  while (i < lines.length) {
    let line = lines[i]!

    if (line.trim().length === 0) {
      i++
      continue
    }

    // Fenced code
    let fence = line.match(FENCE)
    if (fence) {
      let lang = fence[1] ?? ''
      let code: string[] = []
      i++
      while (i < lines.length && !/^\s*```/.test(lines[i]!)) {
        code.push(lines[i]!)
        i++
      }
      i++
      blocks.push({ type: 'codeBlock', lang, code: code.join('\n') })
      continue
    }

    // Thematic break — checked before headings so `---` is not a setext rule.
    if (THEMATIC.test(line)) {
      blocks.push({ type: 'thematicBreak' })
      i++
      continue
    }

    // ATX heading
    let heading = line.match(HEADING)
    if (heading) {
      let children = parseInline(heading[2]!.replace(/\s+#+\s*$/, ''))
      blocks.push({
        type: 'heading',
        level: heading[1]!.length,
        id: slugify(inlineText(children)),
        children,
      })
      i++
      continue
    }

    // Blockquote — collect the run, strip markers, parse recursively.
    if (line.startsWith('>')) {
      let quoted: string[] = []
      while (i < lines.length && (lines[i]!.startsWith('>') || lines[i]!.trim().length > 0)) {
        if (!lines[i]!.startsWith('>') && quoted.length > 0 && lines[i]!.trim().length === 0) break
        if (!lines[i]!.startsWith('>') && !/^\s/.test(lines[i]!) && quoted.length > 0) {
          // Lazy continuation of the previous quote line.
          quoted.push(lines[i]!)
          i++
          continue
        }
        if (!lines[i]!.startsWith('>')) break
        quoted.push(lines[i]!.replace(/^>\s?/, ''))
        i++
      }
      blocks.push({ type: 'blockquote', children: parseBlocks(quoted) })
      continue
    }

    // Pipe table: header row followed by a delimiter row.
    if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]*-[\s:|-]*$/.test(lines[i + 1]!)) {
      let table = parseTable(lines, i)
      if (table) {
        blocks.push(table.node)
        i = table.next
        continue
      }
    }

    // Raw HTML block
    if (HTML_BLOCK_START.test(line)) {
      let html: string[] = []
      while (i < lines.length && lines[i]!.trim().length > 0) {
        html.push(lines[i]!)
        i++
      }
      blocks.push(...parseHtmlBlock(html.join('\n')))
      continue
    }

    // Lists (with nesting handled by recursive parse of the item body)
    if (BULLET.test(line) || ORDERED.test(line)) {
      let list = parseList(lines, i)
      blocks.push(list.node)
      i = list.next
      continue
    }

    // Indented code block — only at top level, which is where the archive's
    // tab/4-space code samples live.
    if (INDENTED.test(line)) {
      let code: string[] = []
      while (i < lines.length && (INDENTED.test(lines[i]!) || lines[i]!.trim().length === 0)) {
        // Stop if the blank line ends the block (next line is not indented).
        if (lines[i]!.trim().length === 0) {
          let lookahead = i + 1
          while (lookahead < lines.length && lines[lookahead]!.trim().length === 0) lookahead++
          if (lookahead >= lines.length || !INDENTED.test(lines[lookahead]!)) break
          code.push('')
          i++
          continue
        }
        code.push(lines[i]!.match(INDENTED)![1]!)
        i++
      }
      blocks.push({ type: 'codeBlock', lang: '', code: code.join('\n').replace(/\s+$/, '') })
      continue
    }

    // Standalone image
    let image = line.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/)
    if (image) {
      blocks.push(makeImage(image[1]!, image[2]!, image[3]))
      i++
      continue
    }

    // Paragraph
    let paragraph: string[] = [line]
    i++
    while (i < lines.length && !isBlockStart(lines[i]!) && !INDENTED.test(lines[i]!)) {
      paragraph.push(lines[i]!)
      i++
    }
    blocks.push({ type: 'paragraph', children: parseInline(paragraph.join('\n').trim()) })
  }

  return blocks
}

function splitRow(row: string): string[] {
  return row
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim())
}

function parseTable(lines: string[], start: number): { node: BlockNode; next: number } | null {
  let header = splitRow(lines[start]!)
  let aligns = splitRow(lines[start + 1]!).map((spec): TableCell['align'] => {
    let left = spec.startsWith(':')
    let right = spec.endsWith(':')
    if (left && right) return 'center'
    if (right) return 'right'
    if (left) return 'left'
    return undefined
  })

  if (header.length === 0) return null

  let head: TableCell[] = header.map((cell, index) => ({
    children: parseInline(cell),
    align: aligns[index],
  }))

  let rows: TableCell[][] = []
  let i = start + 2
  while (i < lines.length && lines[i]!.includes('|') && lines[i]!.trim().length > 0) {
    rows.push(
      splitRow(lines[i]!).map((cell, index) => ({
        children: parseInline(cell),
        align: aligns[index],
      })),
    )
    i++
  }

  return { node: { type: 'table', head, rows }, next: i }
}

function parseList(lines: string[], start: number): { node: BlockNode; next: number } {
  let first = lines[start]!.match(BULLET) ?? lines[start]!.match(ORDERED)!
  let ordered = ORDERED.test(lines[start]!) && !BULLET.test(lines[start]!)
  let baseIndent = first[1]!.length
  let items: ListItem[] = []
  let i = start

  while (i < lines.length) {
    let line = lines[i]!
    let match = line.match(BULLET) ?? line.match(ORDERED)
    let isOrdered = ORDERED.test(line) && !BULLET.test(line)

    if (!match || match[1]!.length !== baseIndent || isOrdered !== ordered) {
      if (line.trim().length === 0) {
        // A blank line only ends the list if the next content dedents out.
        let lookahead = i + 1
        while (lookahead < lines.length && lines[lookahead]!.trim().length === 0) lookahead++
        if (lookahead >= lines.length) break
        let nextMatch = lines[lookahead]!.match(BULLET) ?? lines[lookahead]!.match(ORDERED)
        let indented = /^(\s+)/.exec(lines[lookahead]!)?.[1]?.length ?? 0
        if (!(nextMatch && nextMatch[1]!.length === baseIndent) && indented <= baseIndent) break
        i = lookahead
        continue
      }
      break
    }

    // Gather this item: its own text plus every following more-indented line.
    let body: string[] = [match[3]!]
    i++
    while (i < lines.length) {
      let next = lines[i]!
      if (next.trim().length === 0) {
        let lookahead = i + 1
        while (lookahead < lines.length && lines[lookahead]!.trim().length === 0) lookahead++
        if (lookahead >= lines.length) break
        let indent = /^(\s*)/.exec(lines[lookahead]!)![1]!.length
        if (indent <= baseIndent) break
        body.push('')
        i++
        continue
      }
      let indent = /^(\s*)/.exec(next)![1]!.length
      if (indent <= baseIndent) break
      body.push(next.slice(Math.min(indent, baseIndent + 2)))
      i++
    }

    items.push({ children: parseBlocks(body) })
  }

  return { node: { type: 'list', ordered, items }, next: i }
}

// ---------------------------------------------------------------------------
// HTML subset -> nodes (allowlist only; nothing else can reach the output)
// ---------------------------------------------------------------------------

function parseHtmlBlock(html: string): BlockNode[] {
  let blocks: BlockNode[] = []
  let rest = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '')

  // <figure> ... <figcaption>caption</figcaption> </figure>
  let figure = rest.match(/<figure[^>]*>([\s\S]*?)<\/figure>/i)
  if (figure) {
    let inner = figure[1]!
    let caption = inner.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/i)
    let withoutCaption = inner.replace(/<figcaption[\s\S]*?<\/figcaption>/i, '')
    blocks.push({
      type: 'figure',
      children: parseHtmlBlock(withoutCaption),
      caption: caption ? parseInline(caption[1]!.trim()) : null,
    })
    let after = rest.slice(figure.index! + figure[0].length).trim()
    if (after) blocks.push(...parseHtmlBlock(after))
    return blocks
  }

  // <iframe src="..."> — only allowlisted embed hosts survive.
  let iframe = rest.match(/<iframe[^>]*?src=["']([^"']+)["'][^>]*>[\s\S]*?<\/iframe>/i)
  if (iframe) {
    let src = safeUrl(iframe[1]!)
    if (src) {
      try {
        let host = new URL(src, 'https://example.com').host
        if (EMBED_HOSTS.includes(host)) {
          let title = iframe[0].match(/title=["']([^"']*)["']/)?.[1]
          blocks.push({ type: 'embed', src, title })
        }
      } catch {
        // Unparseable src: drop the embed.
      }
    }
    let after = rest.slice(iframe.index! + iframe[0].length).trim()
    if (after) blocks.push(...parseHtmlBlock(after))
    return blocks
  }

  // <table>
  let table = rest.match(/<table[^>]*>([\s\S]*?)<\/table>/i)
  if (table) {
    let rows = [...table[1]!.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map((row) =>
      [...row[1]!.matchAll(/<(th|td)[^>]*>([\s\S]*?)<\/\1>/gi)].map((cell) => ({
        children: parseInline(cell[2]!.trim()),
      })),
    )
    let isHeader = /<th[^>]*>/i.test(table[1]!)
    blocks.push({
      type: 'table',
      head: isHeader ? (rows[0] ?? []) : [],
      rows: isHeader ? rows.slice(1) : rows,
    })
    let after = rest.slice(table.index! + table[0].length).trim()
    if (after) blocks.push(...parseHtmlBlock(after))
    return blocks
  }

  // <pre><code>...</code></pre>
  let pre = rest.match(/<pre[^>]*>([\s\S]*?)<\/pre>/i)
  if (pre) {
    let code = pre[1]!.replace(/<\/?code[^>]*>/gi, '')
    blocks.push({ type: 'codeBlock', lang: '', code: decodeEntities(code).trim() })
    let after = rest.slice(pre.index! + pre[0].length).trim()
    if (after) blocks.push(...parseHtmlBlock(after))
    return blocks
  }

  // Anything else (<p>, <div>, bare <img>) collapses to inline content, which
  // already handles images, links and emphasis safely.
  let inline = parseInline(rest.replace(/\s*\n\s*/g, ' ').trim())
  let images = inline.filter((node) => node.type === 'image')
  let others = inline.filter((node) => node.type !== 'image')

  for (let image of images) {
    if (image.type !== 'image') continue
    blocks.push({
      type: 'image',
      alt: image.alt,
      src: image.src,
      title: image.title,
      missing: image.missing,
    })
  }
  if (others.some((node) => inlineText([node]).trim().length > 0)) {
    blocks.push({ type: 'paragraph', children: others })
  }

  return blocks
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export function parseMarkdown(source: string): BlockNode[] {
  let blocks = parseBlocks(source.replace(/\r\n/g, '\n').split('\n'))
  return dedupeHeadingIds(blocks)
}

/** Heading ids must be unique for the table of contents to anchor correctly. */
function dedupeHeadingIds(blocks: BlockNode[]): BlockNode[] {
  let seen = new Map<string, number>()

  function walk(nodes: BlockNode[]) {
    for (let node of nodes) {
      if (node.type === 'heading') {
        let count = seen.get(node.id) ?? 0
        seen.set(node.id, count + 1)
        if (count > 0) node.id = `${node.id}-${count + 1}`
      } else if (node.type === 'blockquote' || node.type === 'figure') {
        walk(node.children)
      } else if (node.type === 'list') {
        for (let item of node.items) walk(item.children)
      }
    }
  }

  walk(blocks)
  return blocks
}

export function getHeadings(blocks: BlockNode[]): Heading[] {
  return blocks
    .filter((block): block is Extract<BlockNode, { type: 'heading' }> => block.type === 'heading')
    .filter((block) => block.level === 2 || block.level === 3)
    .map((block) => ({ id: block.id, text: inlineText(block.children), level: block.level }))
}

export function toPlainText(
  blocks: BlockNode[],
  options: { includeHeadings?: boolean } = {},
): string {
  let { includeHeadings = true } = options
  let out: string[] = []

  function walk(nodes: BlockNode[]) {
    for (let node of nodes) {
      switch (node.type) {
        case 'heading':
          if (includeHeadings) out.push(inlineText(node.children))
          break
        case 'paragraph':
          out.push(inlineText(node.children))
          break
        case 'blockquote':
        case 'figure':
          walk(node.children)
          break
        case 'list':
          for (let item of node.items) walk(item.children)
          break
        default:
          break
      }
    }
  }

  walk(blocks)
  return out.join(' ').replace(/\s+/g, ' ').trim()
}

