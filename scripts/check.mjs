// Self-check for link builders and product data. Run: npm run check
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { whatsappUrl, telUrl, productMessage } from '../src/lib/links.js'
import { products, categories } from '../src/data/catalog.js'

assert.equal(whatsappUrl('hi', null), null)
assert.equal(whatsappUrl('hi', '12345'), null)
assert.equal(
  whatsappUrl(productMessage('Round Frame & Co'), '+91 98000-00000'),
  'https://wa.me/919800000000?text=Hello%20Netram%20Opticals%2C%20I%20am%20interested%20in%20Round%20Frame%20%26%20Co.%20Please%20share%20more%20details.',
)
assert.equal(telUrl(null), null)
assert.equal(telUrl('+91 98000 00000'), 'tel:+919800000000')

const catIds = new Set(categories.map((c) => c.id))
const ids = new Set()
for (const p of [...products, ...categories]) {
  assert.ok(existsSync(new URL(`../public${p.image}`, import.meta.url)), `missing image ${p.image}`)
}
for (const p of products) {
  assert.ok(catIds.has(p.category), `${p.id}: unknown category ${p.category}`)
  assert.ok(!ids.has(p.id), `duplicate id ${p.id}`)
  ids.add(p.id)
}
console.log(`ok: links + ${products.length} products + ${categories.length} categories`)
