import type { Handle } from 'remix/ui'

import type { BlockNode, InlineNode, TableCell } from '../lib/markdown.ts'
import { cx } from '../lib/cx.ts'
import { CodeBlock } from './code-block.tsx'

// Internal page links in the Markdown (/post/slug) get the trailing slash the
// exported pages are served at, so they do not bounce through a redirect.
function internalHref(href: string): string {
  return /^\/(post|kategori)\/[^/?#.]+$/.test(href) ? href + '/' : href
}

function Inline(handle: Handle<{ nodes: InlineNode[] }>) {
  return () => (
    <>
      {handle.props.nodes.map((node, index) => {
        switch (node.type) {
          case 'text':
            return node.value
          case 'strong':
            return (
              <strong key={index}>
                <Inline nodes={node.children} />
              </strong>
            )
          case 'em':
            return (
              <em key={index}>
                <Inline nodes={node.children} />
              </em>
            )
          case 'del':
            return (
              <del key={index}>
                <Inline nodes={node.children} />
              </del>
            )
          case 'code':
            return <code key={index}>{node.value}</code>
          case 'break':
            return <br key={index} />
          case 'link': {
            let external = /^https?:\/\//.test(node.href)
            return (
              <a
                key={index}
                href={internalHref(node.href)}
                title={node.title}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
              >
                <Inline nodes={node.children} />
              </a>
            )
          }
          case 'image':
            return node.missing ? (
              <MissingImage key={index} alt={node.alt} />
            ) : (
              <img key={index} src={node.src} alt={node.alt} title={node.title} loading="lazy" />
            )
        }
      })}
    </>
  )
}

/**
 * Several 2013–2015 articles referenced images on Dropbox's public-folder
 * hosting, which was retired in 2017. Rather than drop the content silently we
 * show that an illustration belonged here.
 */
function MissingImage(handle: Handle<{ alt: string }>) {
  return () => (
    <span className="flex flex-col items-center gap-1 rounded-none border border-dashed border-gray-950/15 bg-gray-950/2.5 px-4 py-6 text-center dark:border-white/15 dark:bg-white/5">
      <span className="text-xs/5 font-medium text-gray-500">Gambar tidak lagi tersedia</span>
      {handle.props.alt ? (
        <span className="text-xs/5 text-gray-500 italic">{handle.props.alt}</span>
      ) : null}
    </span>
  )
}

function Cells(handle: Handle<{ cells: TableCell[]; header?: boolean }>) {
  return () => {
    let { cells, header } = handle.props

    return (
      <tr>
        {cells.map((cell, index) => {
          let className = cx(
            'border border-gray-950/10 px-3 py-2 align-top dark:border-white/10',
            cell.align === 'center' && 'text-center',
            cell.align === 'right' && 'text-right',
            header && 'font-semibold text-gray-950 dark:text-white',
          )

          return header ? (
            <th key={index} scope="col" className={className}>
              <Inline nodes={cell.children} />
            </th>
          ) : (
            <td key={index} className={className}>
              <Inline nodes={cell.children} />
            </td>
          )
        })}
      </tr>
    )
  }
}

function Block(handle: Handle<{ node: BlockNode }>) {
  return () => {
    let { node } = handle.props

    switch (node.type) {
      case 'heading': {
        let children = <Inline nodes={node.children} />
        if (node.level === 1) return <h1 id={node.id}>{children}</h1>
        if (node.level === 2) return <h2 id={node.id}>{children}</h2>
        if (node.level === 3) return <h3 id={node.id}>{children}</h3>
        if (node.level === 4) return <h4 id={node.id}>{children}</h4>
        return <h5 id={node.id}>{children}</h5>
      }

      case 'paragraph':
        return (
          <p>
            <Inline nodes={node.children} />
          </p>
        )

      case 'list': {
        let items = node.items.map((item, index) => (
          <li key={index}>
            <Markdown blocks={item.children} />
          </li>
        ))
        return node.ordered ? <ol>{items}</ol> : <ul>{items}</ul>
      }

      case 'codeBlock':
        return <CodeBlock code={node.code} lang={node.lang} />


      case 'image':
        return node.missing ? (
          <MissingImage alt={node.alt} />
        ) : (
          <img src={node.src} alt={node.alt} title={node.title} loading="lazy" />
        )

      case 'blockquote':
        return (
          <blockquote>
            <Markdown blocks={node.children} />
          </blockquote>
        )

      case 'table':
        return (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              {node.head.length > 0 ? (
                <thead>
                  <Cells cells={node.head} header />
                </thead>
              ) : null}
              <tbody>
                {node.rows.map((row, index) => (
                  <Cells key={index} cells={row} />
                ))}
              </tbody>
            </table>
          </div>
        )

      case 'thematicBreak':
        return <hr className="border-gray-950/10 dark:border-white/10" />

      case 'figure':
        return (
          <figure>
            <Markdown blocks={node.children} />
            {node.caption ? (
              <figcaption className="mt-2 text-center text-xs/5 text-gray-500 italic">
                <Inline nodes={node.caption} />
              </figcaption>
            ) : null}
          </figure>
        )

      case 'embed':
        return (
          <div className="aspect-video overflow-hidden rounded-none">
            <iframe
              src={node.src}
              title={node.title ?? 'Video'}
              loading="lazy"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        )
    }
  }
}

export function Markdown(handle: Handle<{ blocks: BlockNode[] }>) {
  return () => (
    <>
      {handle.props.blocks.map((block, index) => (
        <Block key={index} node={block} />
      ))}
    </>
  )
}
