import http from 'node:http'
import fs from 'node:fs'
import { randomUUID } from 'node:crypto'
const file = new URL('./stock.json', import.meta.url)
let store = fs.existsSync(file)
  ? JSON.parse(fs.readFileSync(file, 'utf8'))
  : { products: [], categories: [], history: [] }
function check(ok, message) {
  if (!ok) throw Error(message)
}
function clean(value) {
  return String(value ?? '').trim()
}
function change(db, method, group, id, input) {
  const { products, categories, history } = db
  function record(item, delta) {
    if (delta)
      history.unshift({
        id: randomUUID(),
        sku: item.sku,
        name: item.name,
        delta,
        balance: item.quantity,
        date: new Date().toISOString(),
      })
  }
  if (group === 'inventory') {
    if (method === 'GET' && !id) return { products, history }
    check(id === 'adjust' && method === 'POST', 'Invalid adjustment')
    const item = products.find((p) => p.id === input.productId)
    check(item, 'Choose a product')
    const delta = Number(input.delta)
    check(
      Number.isSafeInteger(delta) && delta !== 0,
      'Enter a positive whole number'
    )
    check(
      Number.isSafeInteger(item.quantity + delta) && item.quantity + delta >= 0,
      'Invalid stock balance'
    )
    item.quantity += delta
    record(item, delta)
    return item
  }
  check(['products', 'categories'].includes(group), 'Unknown path')
  const rows = db[group],
    item = rows.find((row) => row.id === id)
  if (id) check(item, 'Record no longer exists')
  if (method === 'GET') return item || rows
  if (method === 'DELETE' && item) {
    if (group === 'categories')
      check(
        !products.some((p) => p.categoryId === id),
        'Move products to another category first'
      )
    rows.splice(rows.indexOf(item), 1)
    return { id }
  }
  check(item ? method === 'PUT' : method === 'POST', 'Invalid operation')
  const name = clean(input.name)
  check(name, 'Name is required')
  const row = {
    id: id || randomUUID(),
    name,
    description: clean(input.description),
    status: input.status === 'INACTIVE' ? 'INACTIVE' : 'ACTIVE',
  }
  if (group === 'categories') {
    check(
      !rows.some(
        (c) => c !== item && c.name.toLowerCase() === name.toLowerCase()
      ),
      'Category already exists'
    )
  } else {
    const sku = clean(input.sku).toUpperCase(),
      price = Number(input.price),
      quantity = Number(input.quantity),
      image = clean(input.image)
    check(sku, 'SKU is required')
    check(
      !products.some((p) => p !== item && p.sku === sku),
      'SKU already exists'
    )
    check(
      categories.some((c) => c.id === input.categoryId),
      'Choose a category'
    )
    check(Number.isFinite(price) && price > 0, 'Price must be above zero')
    check(
      clean(input.quantity) && Number.isSafeInteger(quantity) && quantity >= 0,
      'Quantity must be a whole number of zero or more'
    )
    check(!image || /^https:\/\/\S+$/i.test(image), 'Use an HTTPS image URL')
    if (item)
      check(
        input.previousQuantity === item.quantity,
        'Stock changed. Reopen this product.'
      )
    Object.assign(row, {
      sku,
      price,
      quantity,
      image,
      categoryId: input.categoryId,
    })
    record(row, quantity - (item?.quantity ?? 0))
  }
  if (item) Object.assign(item, row)
  else rows.unshift(row)
  return row
}
http
  .createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json')
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS')
    if (req.method === 'OPTIONS') return res.end()
    try {
      const [, prefix, group, id, ...rest] = req.url.split('/')
      check(prefix === 'api' && !rest.length, 'Invalid path')
      let body = ''
      for await (const chunk of req) {
        body += chunk
        check(body.length < 100000, 'Request too large')
      }
      const next = structuredClone(store)
      const result = change(
        next,
        req.method,
        group,
        id,
        JSON.parse(body || '{}')
      )
      if (req.method !== 'GET') {
        fs.writeFileSync(new URL('./stock.tmp', file), JSON.stringify(next))
        fs.renameSync(new URL('./stock.tmp', file), file)
        store = next
      }
      res.end(JSON.stringify(result))
    } catch (error) {
      res.statusCode = 400
      res.end(JSON.stringify({ error: error.message }))
    }
  })
  .listen(4100, '127.0.0.1')
