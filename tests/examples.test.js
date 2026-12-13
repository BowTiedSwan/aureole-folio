import test from 'node:test'
import assert from 'node:assert/strict'
import { validateFolio } from 'aureole-folio'
import { examples } from '../apps/site/examples/leaves.js'

test('all three exhibition leaves can be exported and remounted without site code', () => {
  assert.deepEqual(examples.map(({folio}) => folio.lang), ['he', 'ar', 'en'])
  for (const {folio} of examples) {
    const restored = validateFolio(JSON.parse(JSON.stringify(folio)))
    assert.ok(restored.sections.length >= 2)
    assert.ok(restored.sections.some(section => section.marginArt))
    for (const {figure, marginArt} of restored.sections) {
      for (const asset of [figure, marginArt].filter(Boolean)) {
        assert.match(asset.src, /^(data:image\/|https:\/\/)/)
      }
    }
  }
})
