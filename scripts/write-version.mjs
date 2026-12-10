// Writes public/version.json with the commit being built, so anyone can check
// which commit production runs: https://youssefelkarmi.tech/version.json
// Reads .git directly (git itself is not installed in the build image).
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8').trim() : '')
let commit = process.env.GIT_SHA || ''
let branch = ''
const head = read('.git/HEAD')
if (!commit && head.startsWith('ref: ')) {
  const ref = head.slice(5)
  branch = ref.replace('refs/heads/', '')
  commit = read(`.git/${ref}`)
  if (!commit) {
    const line = read('.git/packed-refs').split('\n').find((l) => l.endsWith(` ${ref}`))
    commit = line ? line.split(' ')[0] : ''
  }
} else if (!commit) {
  commit = head
}
const info = { commit: commit || 'unknown', branch: branch || undefined, builtAt: new Date().toISOString() }
writeFileSync('public/version.json', JSON.stringify(info) + '\n')
console.log('version.json', info)
