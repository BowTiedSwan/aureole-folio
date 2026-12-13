import { mountFolio } from 'aureole-folio'
import 'aureole-folio/style.css'
import { examples } from './leaves.js'

function node(tag, className, text) {
  const element = document.createElement(tag)
  element.className = className
  element.textContent = text
  return element
}
for (const { id, name, label, detail, folio } of examples) {
  const entry = node('section', 'book-entry', '')
  entry.id = id
  const jump = node('a', '', name)
  jump.href = `#${id}`
  document.querySelector('#contents').append(jump)
  const caption = node('header', 'entry-label', '')
  caption.append(node('p', 'label', label), node('h2', '', name), node('p', '', detail))
  const frame = node('div', 'entry-frame', '')
  const download = node('a', 'recipe', 'Download folio JSON ↓')
  download.download = `${id}.json`
  download.href = URL.createObjectURL(new Blob([JSON.stringify(folio, null, 2)], { type:'application/json' }))
  entry.append(caption, frame, download)
  document.querySelector('#leaves').append(entry)
  // Use the locally bundled museum reproduction on the site; the exported
  // recipe keeps the museum's absolute URL so it works in a different project.
  const preview = structuredClone(folio)
  if (id === 'clock') preview.sections[0].figure.src = './studies/elephant.jpg'
  mountFolio(frame, preview)
}
