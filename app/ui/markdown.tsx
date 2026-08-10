import type { Handle } from 'remix/ui'
import type { RemixNode } from 'remix/ui'

import type { BlockNode, InlineNode } from '../lib/markdown.ts'

function Inline(handle: Handle<{ nodes: InlineNode[] }>) {
  return () => {
  let { nodes } = handle.props

  return (
    <>
      {nodes.map((node, index) => {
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
          case 'code':
            return <code key={index}>{node.value}</code>
          case 'link':
            return (
              <a key={index} href={node.href}>
                <Inline nodes={node.children} />
              </a>
            )
        }
      })}
    </>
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
      return <h4 id={node.id}>{children}</h4>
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
          <Inline nodes={item} />
        </li>
      ))
      return node.ordered ? <ol>{items}</ol> : <ul>{items}</ul>
    }
    case 'codeBlock':
      return (
        <pre data-lang={node.lang || undefined}>
          <code>{node.code}</code>
        </pre>
      )
    case 'image':
      return <img src={node.src} alt={node.alt} width={node.width} height={node.height} />
  }
}
}

export function Markdown(handle: Handle<{ blocks: BlockNode[] }>) {
  return () => {
  let { blocks } = handle.props

  return (
    <>
      {blocks.map((block, index) => (
        <Block key={index} node={block} />
      ))}
    </>
  )
}
}
