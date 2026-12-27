import assert from 'node:assert/strict'
import { createServer } from 'vite'

const vite = await createServer({
  root: new URL('..', import.meta.url).pathname,
  appType: 'custom',
  server: { middlewareMode: true },
})

try {
  const { prerender } = await vite.ssrLoadModule('/src/prerender.tsx')
  const { html } = await prerender()
  const section = html.match(/<section[^>]*id="videos"[\s\S]*?<\/section>/)?.[0]
  assert.ok(section, 'Music Videos section must render')
  assert.match(html, /href="#videos"[^>]*>Videos<\/a>/, 'Navigation must link to videos')
  const links = [...section.matchAll(/href="https:\/\/www.youtube.com\/watch\?v=([\w-]{11})"/g)].map(m => m[1])
  const expected = ['ZY8kNFaSf4k', '21_8bsjtWcY', '4vUZF-lCUlM', 'Vn0Ax-YNh18', 'qEDSVS_iCUw', 'a9X2L1T27-4', 'rwaaFwTluLU', 'XwZbFAs7vD0']
  assert.deepEqual(links, expected, 'Each verified music video must appear exactly once, in order')
  assert.match(section, /In Your Town/)
  assert.match(section, /Ghost In Tha System/)
  assert.match(section, /B\. Totty/)
  assert.equal((section.match(/class="video-card/g) ?? []).length, 8)
  assert.equal((section.match(/class="video-thumbnail"/g) ?? []).length, 8)
  assert.equal((section.match(/target="_blank" rel="noopener noreferrer"/g) ?? []).length, 9)
  assert.doesNotMatch(section, /<iframe|<audio|<video|autoplay/i, 'Cards must open YouTube without autoplay or embedded media')
  console.log('PASS: 8 unique verified music-video cards, navigation, thumbnails, safe links, no embedded playback')
} finally {
  await vite.close()
}
