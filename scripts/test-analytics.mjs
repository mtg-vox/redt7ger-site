import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { runInNewContext } from 'node:vm'

const script = readFileSync(new URL('../public/analytics.js', import.meta.url), 'utf8')
const key = 'redt7ger-analytics'
const disable = 'ga-disable-G-NFK5805491'

function visit(store = new Map(), { origin = 'https://redt7ger.com', settings = false } = {}) {
  const clicks = {}
  const listeners = {}
  const tags = []
  const cookies = []
  const status = {}
  const controls = {
    hidden: true,
    setAttribute() {},
    querySelector: () => status,
    querySelectorAll: () => ['granted', 'denied'].map((value) => ({
      dataset: { analyticsChoice: value },
      addEventListener: (event, listener) => { clicks[value] = listener },
    })),
  }
  const window = {
    addEventListener: (event, listener) => { listeners[event] = listener },
  }
  const localStorage = {
    getItem: (name) => store.get(name) ?? null,
    setItem: (name, value) => store.set(name, value),
  }
  const document = {
    body: { append() {} },
    head: { append: (tag) => tags.push(tag.src) },
    querySelector: () => settings ? controls : null,
    createElement: (name) => name === 'aside' ? controls : { addEventListener() {} },
    referrer: 'https://example.com/private?token=not-shared',
    set cookie(value) { cookies.push(value) },
  }
  const location = new URL('/history/b-totty/?email=not-shared#section', origin)

  runInNewContext(script, { window, document, localStorage, location, URL, console })
  return { window, clicks, tags, cookies, controls, status, listeners, localStorage }
}

test('loads the RED T7GER tag only after opt-in and omits full URLs', () => {
  const store = new Map()
  const page = visit(store)
  assert.equal(page.controls.hidden, false)
  assert.deepEqual(page.tags, [])

  page.clicks.granted()
  assert.equal(page.controls.hidden, true)
  assert.deepEqual(page.tags, ['https://www.googletagmanager.com/gtag/js?id=G-NFK5805491'])
  const [, stream, options] = page.window.dataLayer.find(([command]) => command === 'config')
  assert.equal(stream, 'G-NFK5805491')
  assert.equal(options.page_location, 'https://redt7ger.com/history/b-totty/')
  assert.equal(options.page_referrer, 'https://example.com')
  assert.equal(options.allow_ad_personalization_signals, false)
  assert.deepEqual(visit(store).tags, page.tags)
})

test('remembers a decline without loading Google Analytics', () => {
  const store = new Map()
  const page = visit(store)
  page.clicks.denied()
  assert.deepEqual(page.tags, [])
  const later = visit(store)
  assert.equal(later.controls.hidden, true)
  assert.deepEqual(later.tags, [])
})

test('revoking on the privacy page clears cookies and disables an open page', () => {
  const store = new Map([[key, 'granted']])
  const page = visit(store)
  const privacy = visit(store, { settings: true })
  privacy.clicks.denied()
  assert.deepEqual(privacy.tags, [])
  assert.equal(privacy.status.textContent, 'Analytics is off.')
  assert.deepEqual(privacy.cookies, [
    '_ga=; Max-Age=0; Path=/; Secure',
    '_ga_NFK5805491=; Max-Age=0; Path=/; Secure',
  ])
  page.listeners.storage({ key, newValue: 'denied', storageArea: page.localStorage })
  assert.equal(page.window[disable], true)
  assert.deepEqual(visit(store).tags, [])
})

test('does not load the tag in a preview build even with opt-in', () => {
  const page = visit(new Map([[key, 'granted']]), { origin: 'http://localhost:4173' })
  assert.deepEqual(page.tags, [])
})
