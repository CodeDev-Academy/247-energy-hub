import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const root = process.cwd()
const ssrDir = path.join(root, 'dist-ssr')

await build({
  root,
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.jsx',
    outDir: 'dist-ssr',
    emptyOutDir: true,
  },
})

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const markup = render()

const file = path.join(root, 'dist', 'index.html')
const doc = fs.readFileSync(file, 'utf8')
if (!doc.includes('<div id="root"></div>')) {
  throw new Error('Could not find the empty #root element in dist/index.html')
}

fs.writeFileSync(file, doc.replace('<div id="root"></div>', `<div id="root">${markup}</div>`))

// The markup is already on screen, so the React bundle is only needed for
// interactivity. Let fonts and the hero photo use the bandwidth first.
const patched = fs
  .readFileSync(file, 'utf8')
  .replace(
    /<script type="module" crossorigin src="([^"]+)"><\/script>/,
    '<script type="module" crossorigin fetchpriority="low" src="$1"></script>',
  )
fs.writeFileSync(file, patched)

fs.rmSync(ssrDir, { recursive: true, force: true })

console.log(`prerendered index.html (${Math.round(markup.length / 1024)} KB of markup)`)
