import test from 'node:test'
import assert from 'node:assert/strict'
import { appendSection, validateFolio, svgAsset, generateAsset } from 'aureole-folio'

const folio = { theme: 'celestial', lang: 'he', title: 'אור', sections: [] }

test('append a section without mutating a previous edition', () => {
  const next = appendSection(folio, { text: 'אור חדש', margin: 'הערה' })
  assert.equal(next.sections[0].margin, 'הערה')
  assert.deepEqual(folio.sections, [])
})

test('invalid model output identifies the field', () => {
  assert.throws(() => validateFolio({ ...folio, sections: [{ text: 42 }] }), /text/)
})

test('SVG and generated assets share the figure contract', async () => {
  const art = svgAsset('<svg xmlns="http://www.w3.org/2000/svg"/>', 'Study')
  assert.match(art.src, /^data:image\/svg\+xml/)
  const result = await generateAsset({prompt:'Draw an olive branch', alt:'Olive branch'}, async ({prompt}) => {
    assert.match(prompt, /olive/)
    return '/olive.png'
  })
  assert.deepEqual(result, { src:'/olive.png', alt:'Olive branch' })
})
