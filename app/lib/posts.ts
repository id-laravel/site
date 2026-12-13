import * as fs from 'node:fs/promises'
import * as path from 'node:path'

import { parseMarkdown, toPlainText, type BlockNode } from './markdown.ts'

export type Post = {
  slug: string
  title: string
  author: string
  date: string
  categories: string[]
  description: string | null
  excerpt: string
  readingMinutes: number
}

export type Category = {
  slug: string
  name: string
  description: string
}

/**
 * The archive carried 41 loosely-typed Jigsaw tags (`laravel-5`, `5.1`,
 * `laravel 6`, ...). The migration folded them into this taxonomy; the labels
 * below are what readers actually see.
 */
export const CATEGORIES: Category[] = [
  { slug: 'laravel', name: 'Laravel', description: 'Fitur, konsep, dan praktik terbaik framework Laravel.' },
  { slug: 'dasar', name: 'Dasar', description: 'Materi fundamental untuk yang baru memulai.' },
  { slug: 'php', name: 'PHP', description: 'Bahasa PHP, Composer, dan ekosistemnya.' },
  { slug: 'database', name: 'Database', description: 'Migration, relasi, dan pengelolaan data.' },
  { slug: 'eloquent', name: 'Eloquent', description: 'ORM bawaan Laravel dan cara memanfaatkannya.' },
  { slug: 'autentikasi', name: 'Autentikasi', description: 'Login, registrasi, dan pengamanan akses.' },
  { slug: 'form', name: 'Form & Validasi', description: 'Membangun form dan memvalidasi input pengguna.' },
  { slug: 'tips', name: 'Tips & Trik', description: 'Potongan kode dan trik praktis sehari-hari.' },
  { slug: 'tooling', name: 'Tools & Editor', description: 'IDE, extension, dan alat bantu pengembangan.' },
  { slug: 'package', name: 'Package', description: 'Paket pihak ketiga pilihan.' },
  { slug: 'laravolt', name: 'Laravolt', description: 'Platform admin Laravel buatan Indonesia.' },
  { slug: 'review', name: 'Review', description: 'Ulasan buku, ebook, dan sumber belajar.' },
  { slug: 'komunitas', name: 'Komunitas', description: 'Kabar dan arah komunitas Laravel Indonesia.' },
  { slug: 'sponsor', name: 'Sponsor', description: 'Konten bersponsor dari mitra kami.' },
]

const CATEGORY_BY_SLUG = new Map(CATEGORIES.map((category) => [category.slug, category]))

const POSTS_DIR = path.join(process.cwd(), 'app/data/posts')

type LoadedPost = { post: Post; body: string }

let cache: Promise<LoadedPost[]> | null = null

function parseFrontmatter(source: string): { meta: Record<string, string>; body: string } {
  if (!source.startsWith('---')) return { meta: {}, body: source }

  let end = source.indexOf('\n---', 3)
  if (end === -1) return { meta: {}, body: source }

  let raw = source.slice(3, end)
  let body = source.slice(end + 4)
  let meta: Record<string, string> = {}

  for (let line of raw.split('\n')) {
    let match = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/)
    if (!match) continue
    let value = match[2]!.trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    meta[match[1]!] = value
  }

  return { meta, body }
}

function parseList(value: string | undefined): string[] {
  if (!value) return []
  return value
    .replace(/^\[|\]$/g, '')
    .split(',')
    .map((item) => item.trim().replace(/^["']|["']$/g, ''))
    .filter(Boolean)
}

function buildExcerpt(blocks: BlockNode[], fallback: string): string {
  // Headings are excluded so an excerpt does not open mid-section title.
  let text = toPlainText(blocks, { includeHeadings: false })
  if (text.length === 0) return fallback

  if (text.length <= 180) return text
  let truncated = text.slice(0, 180)
  let lastSpace = truncated.lastIndexOf(' ')
  return `${truncated.slice(0, lastSpace > 120 ? lastSpace : 180).trimEnd()}…`
}

async function loadAll(): Promise<LoadedPost[]> {
  let files = (await fs.readdir(POSTS_DIR)).filter((file) => file.endsWith('.md'))

  let loaded = await Promise.all(
    files.map(async (file) => {
      let slug = file.replace(/\.md$/, '')
      let source = await fs.readFile(path.join(POSTS_DIR, file), 'utf-8')
      let { meta, body } = parseFrontmatter(source)
      let blocks = parseMarkdown(body)
      let plain = toPlainText(blocks)
      // Some titles quote code with backticks; plain text reads better in lists and <title>.
      let title = (meta.title ?? slug).replace(/`/g, '')

      let post: Post = {
        slug,
        title,
        author: meta.author || 'ID Laravel',
        date: meta.date ?? '',
        categories: parseList(meta.categories),
        description: meta.description || null,
        excerpt: meta.description || buildExcerpt(blocks, `Catatan singkat: ${title}.`),
        readingMinutes: Math.max(1, Math.round(plain.split(/\s+/).filter(Boolean).length / 200)),
      }

      return { post, body }
    }),
  )

  // Newest first; ties fall back to slug so ordering stays stable.
  return loaded.sort((a, b) => {
    if (a.post.date === b.post.date) return a.post.slug.localeCompare(b.post.slug)
    return a.post.date < b.post.date ? 1 : -1
  })
}

function all(): Promise<LoadedPost[]> {
  // Content is read-only at runtime, so one read per process is enough.
  cache ??= loadAll()
  return cache
}

export async function getPosts(): Promise<Post[]> {
  return (await all()).map(({ post }) => post)
}

export async function getPost(
  slug: string,
): Promise<{ post: Post; content: BlockNode[]; previous: Post | null; next: Post | null } | null> {
  let posts = await all()
  let index = posts.findIndex(({ post }) => post.slug === slug)
  if (index === -1) return null

  return {
    post: posts[index]!.post,
    content: parseMarkdown(posts[index]!.body),
    // `posts` is newest-first, so the newer neighbour sits at a lower index.
    next: index > 0 ? posts[index - 1]!.post : null,
    previous: index < posts.length - 1 ? posts[index + 1]!.post : null,
  }
}

export async function getPostsByCategory(slug: string): Promise<Post[]> {
  return (await getPosts()).filter((post) => post.categories.includes(slug))
}

export async function getCategoriesWithCounts(): Promise<(Category & { count: number })[]> {
  let posts = await getPosts()

  return CATEGORIES.map((category) => ({
    ...category,
    count: posts.filter((post) => post.categories.includes(category.slug)).length,
  }))
    .filter((category) => category.count > 0)
    .sort((a, b) => b.count - a.count)
}

export function getCategory(slug: string): Category | null {
  return CATEGORY_BY_SLUG.get(slug) ?? null
}

export function categoryName(slug: string): string {
  return CATEGORY_BY_SLUG.get(slug)?.name ?? slug
}

/** Other posts sharing the most categories, newest first. */
export async function getRelatedPosts(post: Post, limit = 3): Promise<Post[]> {
  let posts = await getPosts()

  return posts
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => ({
      candidate,
      score: candidate.categories.filter((category) => post.categories.includes(category)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ candidate }) => candidate)
}

export async function getAuthors(): Promise<{ name: string; count: number }[]> {
  let posts = await getPosts()
  let counts = new Map<string, number>()

  for (let post of posts) counts.set(post.author, (counts.get(post.author) ?? 0) + 1)

  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
}

const DATE_FORMATTER = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatDate(date: string): string {
  if (!date) return ''
  let parsed = new Date(`${date}T00:00:00Z`)
  return Number.isNaN(parsed.getTime()) ? date : DATE_FORMATTER.format(parsed)
}

// Pages are exported as `<path>/index.html`, which Cloudflare Pages serves at
// the trailing-slash URL (the form the old Jigsaw site used). Link to that form
// so no click goes through a redirect.
export function postUrl(slug: string): string {
  return `/post/${slug}/`
}

export function categoryUrl(slug: string): string {
  return `/kategori/${slug}/`
}

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

/** `2015-04-07` -> `7 Apr`. Deterministic, so server and client agree. */
export function formatDayMonth(date: string): string {
  let [, month, day] = date.split('-')
  let index = Number(month) - 1
  if (!day || index < 0 || index > 11) return date
  return `${Number(day)} ${MONTHS_SHORT[index]}`
}

/** Posts grouped by year, keeping the input (newest-first) order. */
export function groupByYear(posts: Post[]): [string, Post[]][] {
  let groups = new Map<string, Post[]>()
  for (let post of posts) {
    let year = post.date.slice(0, 4)
    let list = groups.get(year) ?? []
    list.push(post)
    groups.set(year, list)
  }
  return [...groups.entries()]
}

/**
 * Which Laravel major was current on a given date. Boundaries are the first
 * release of each major (laravel/framework tags and release notes). It is the
 * version an article was written against, not something each article states.
 */
// Tambahkan era baru di sini sebelum artikel pertama yang lebih baru dari L10 masuk.
const LARAVEL_ERAS: { from: string; short: string; name: string }[] = [
  { from: '2023-02-14', short: 'L10', name: 'Laravel 10' },
  { from: '2022-02-08', short: 'L9', name: 'Laravel 9' },
  { from: '2020-09-08', short: 'L8', name: 'Laravel 8' },
  { from: '2020-03-03', short: 'L7', name: 'Laravel 7' },
  { from: '2019-09-03', short: 'L6', name: 'Laravel 6' },
  { from: '2015-02-04', short: 'L5', name: 'Laravel 5' },
  { from: '0000-00-00', short: 'L4', name: 'Laravel 4' },
]

export function laravelEra(date: string): { short: string; name: string } {
  return LARAVEL_ERAS.find((era) => date >= era.from) ?? LARAVEL_ERAS[LARAVEL_ERAS.length - 1]!
}

/** Sentence shown under the title of every article about its age. */
export function eraNote(date: string): string {
  let era = laravelEra(date)
  return `Saat itu ${era.name} adalah versi terbaru, jadi langkah, nama kelas, atau perintah di bawah bisa sudah berubah.`
}
