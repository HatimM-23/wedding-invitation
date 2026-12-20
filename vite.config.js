import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// The invitation comes in three versions, each at its own address on the same site:
//   /         every function, 26 to 28 January
//   /dhule/   27 and 28 January
//   /nikah/   28 January
//   /indore/  26 January
// index.html holds all of it. A part that only some versions show is wrapped in
//   <!-- for: full dhule --> ... <!-- end -->
// naming the versions that keep it. Each folder's index.html is only a placeholder:
// their page is index.html with the other versions' parts left out.
const root = dirname(fileURLToPath(import.meta.url))
const versions = { '.': 'full', dhule: 'dhule', nikah: 'nikah', indore: 'indore' } // folder: version

const marker = /<!-- for: ([^>]*?) -->([\s\S]*?)<!-- end -->/g
function only(html, version) {
  const page = html.replace(marker, (_, names, part) => {
    const list = names.trim().split(/\s+/)
    const unknown = list.find(name => !Object.values(versions).includes(name))
    if (unknown) throw new Error(`index.html: no version is called "${unknown}"`)
    return list.includes(version) ? part : ''
  })
  if (/<!-- (for:|end -->)/.test(page)) throw new Error('index.html: a <!-- for: --> or <!-- end --> marker has no partner')
  return page
}

const invitationVersions = {
  name: 'invitation-versions',
  transformIndexHtml: {
    order: 'pre',
    handler(html, { filename }) {
      const version = versions[relative(root, dirname(filename)).replace(/\\/g, '/') || '.']
      if (!version) return html
      return only(version === 'full' ? html : readFileSync(resolve(root, 'index.html'), 'utf8'), version)
    },
  },
  // while developing, a change to index.html refreshes all three versions
  handleHotUpdate({ file, server }) {
    if (resolve(file) === resolve(root, 'index.html')) server.ws.send({ type: 'full-reload' })
  },
}

export default defineConfig({
  base: './',
  plugins: [invitationVersions],
  build: {
    rollupOptions: { input: Object.keys(versions).map(folder => resolve(root, folder, 'index.html')) },
  },
})
