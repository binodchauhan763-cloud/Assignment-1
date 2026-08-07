import test from 'node:test'
import assert from 'node:assert/strict'
import scpData from './scpData.json' with { type: 'json' }

test('contains five SCP entries from the supplied catalogue', () => {
  assert.equal(scpData.length, 5)
  assert.deepEqual(
    scpData.map((entry) => entry.id),
    ['SCP-002', 'SCP-003', 'SCP-004', 'SCP-005', 'SCP-006'],
  )
})

test('every entry includes renderable dossier content', () => {
  scpData.forEach((entry) => {
    assert.ok(entry.objectClass)
    assert.ok(entry.summary.length > 40)
    assert.ok(entry.sections.length >= 2)
    assert.ok(entry.sections.every((section) => section.paragraphs.length >= 1))
  })
})

test('image-backed entries point to public assets', () => {
  const withImages = scpData.filter((entry) => entry.image)
  assert.deepEqual(
    withImages.map((entry) => entry.image),
    [
      '/images/800px-SCP002.jpg',
      '/images/SCP004_door.jpg',
      '/images/SCP-005.jpg',
    ],
  )
})
