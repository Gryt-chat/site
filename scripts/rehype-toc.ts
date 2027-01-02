// Gives every h2 and h3 an id, and puts a <Toc> at the top of any post with four or more h2s.
// The items travel as a JSON string attribute, so the contents are in the prerendered HTML.

import type { Node } from './rehype-citations.ts'

const MIN_SECTIONS = 4

const text = (n: Node): string => n.value ?? (n.children ?? []).map(text).join('')

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'o')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export default function rehypeToc() {
  return (tree: Node) => {
    const top = tree.children ?? []
    const taken = new Set<string>()
    const items: { id: string; title: string }[] = []

    for (const node of top) {
      if (node.tagName !== 'h2' && node.tagName !== 'h3') continue
      const title = text(node).trim()
      const existing = node.properties?.id
      let id = typeof existing === 'string' ? existing : slugify(title) || 'section'
      if (typeof existing !== 'string') {
        for (let n = 2; taken.has(id); n++) id = `${slugify(title) || 'section'}-${n}`
        node.properties = { ...node.properties, id }
      }
      taken.add(id)
      if (node.tagName === 'h2') items.push({ id, title })
    }

    if (items.length < MIN_SECTIONS) return
    top.unshift({
      type: 'mdxJsxFlowElement',
      name: 'Toc',
      attributes: [{ type: 'mdxJsxAttribute', name: 'items', value: JSON.stringify(items) }],
      children: [],
    } as Node)
  }
}
