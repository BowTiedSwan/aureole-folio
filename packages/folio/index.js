import Ajv from 'ajv'
import { prepare, layout } from '@chenglou/pretext'
import schema from './schema.json' with { type: 'json' }

const check = new Ajv().compile(schema)

export function validateFolio(folio) {
  if (!check(folio)) {
    const error = check.errors[0]
    throw new TypeError(`${error.instancePath || 'folio'}: ${error.message}`)
  }
  return folio
}

export function appendSection(folio, section) {
  return validateFolio({ ...folio, sections: [...folio.sections, section] })
}

export function svgAsset(svg, alt) {
  return { src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`, alt }
}

export async function generateAsset({ prompt, alt }, provider) {
  const src = await provider({ prompt, alt })
  if (typeof src !== 'string' || !src.trim()) throw new TypeError('Expected an image URL from provider')
  return { src, alt }
}

function element(tag, className, text) {
  const node = document.createElement(tag)
  node.className = className
  if (text !== undefined) node.textContent = text
  return node
}

function image(asset) {
  const img = element('img', 'af-art')
  img.src = asset.src
  img.alt = asset.alt
  return img
}

function renderSection(section) {
  const block = element('section', 'af-section')
  const body = element('div', 'af-body')
  block.append(body)
  if (section.heading) body.append(element('h3', 'af-heading', section.heading))
  if (section.figure) {
    const figure = element('figure', `af-figure af-${section.placement || 'plate'}`)
    figure.append(image(section.figure))
    body.append(figure)
  }
  const p = element('p', 'af-text', section.text)
  if (section.initial && section.text.trim()) {
    // Keep joining scripts and combining marks intact; style the opening word for RTL scripts.
    const text = section.text.trimStart()
    const first = /^[\p{M}]*[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(text)
      ? text.match(/^\S+/u)[0]
      : new Intl.Segmenter(undefined, {granularity:'grapheme'}).segment(text)[Symbol.iterator]().next().value.segment
    p.replaceChildren(element('span', 'af-initial', first), text.slice(first.length))
  }
  body.append(p)
  if (section.margin || section.marginArt) {
    const aside = element('aside', 'af-margin')
    if (section.marginArt) aside.append(image(section.marginArt))
    if (section.margin) aside.append(element('p', '', section.margin))
    block.append(aside)
  }
  return block
}

// Find the narrowest title measure with the same line count. Keep a single DOM
// text run so the browser retains native selection, bidi and script shaping.
function balanceTitle(container, title) {
  let fontKey, prepared, disposed = false
  function balance() {
    if (disposed || !container.clientWidth) return
    const css = getComputedStyle(title)
    const font = `${css.fontStyle} ${css.fontWeight} ${css.fontSize} ${css.fontFamily}`
    if (fontKey !== font) {
      prepared = prepare(title.textContent, font)
      fontKey = font
    }
    let high = container.clientWidth, low = 1
    const count = layout(prepared, high, 1).lineCount
    while (high - low > 1) {
      const mid = Math.floor((low + high) / 2)
      if (layout(prepared, mid, 1).lineCount > count) low = mid
      else high = mid
    }
    title.style.maxInlineSize = `${Math.min(container.clientWidth, high + 1)}px`
  }
  const observer = new ResizeObserver(balance)
  observer.observe(container)
  document.fonts.ready.then(() => { fontKey = undefined; balance() })
  return () => { disposed = true; observer.disconnect() }
}

export function mountFolio(host, input) {
  const folio = validateFolio(input)
  const page = element('article', `af-page af-${folio.theme}`)
  page.lang = folio.lang
  page.dir = folio.dir || (/^(ar|he)(-|$)/i.test(folio.lang) ? 'rtl' : 'auto')
  const head = element('header', 'af-head')
  if (folio.rubric) head.append(element('p', 'af-rubric', folio.rubric))
  const title = element('h2', 'af-title', folio.title)
  head.append(title)
  page.append(head, ...folio.sections.map(renderSection))
  host.append(page)
  const stop = balanceTitle(head, title)
  return () => { stop(); page.remove() }
}
