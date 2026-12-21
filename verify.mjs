// Trusted parent. The worker pins this file and the fixtures before running make.
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { strictEqual } from 'node:assert'

// This exercise needs only a pure string mapping. Reject other syntax before
// importing anything. In particular there are no globals, member access,
// escapes, templates, dynamic imports or calls to candidate-defined helpers.
const source = readFileSync('badge.mjs', 'utf8')
const header = /^(?:\s|\/\/[^\r\n\u2028\u2029]*)*export\s+function\s+badge\s*\(\s*state\s*\)\s*\{/
const token = /\s+|\/\/[^\r\n\u2028\u2029]*|(?:if|else|return|state|switch|case|default|break)\b|[{}();?:]|===|!==|'[a-zA-Z ]*'|"[a-zA-Z ]*"/y
const match = header.exec(source)
if (!match) throw new Error('Expected export function badge(state)')
token.lastIndex = match[0].length
while (token.lastIndex < source.length) {
  if (!token.test(source)) throw new Error('Unsupported badge syntax')
}

const cases = JSON.parse(readFileSync('fixtures/issues.json', 'utf8'))
cases.push({ state: 'unknown', expected: 'Pending' })
for (const { state, expected } of cases) {
  const result = spawnSync(process.execPath, ['--input-type=module', '-e', `
    import { badge } from './badge.mjs'
    const label = badge(process.argv[1])
    if (typeof label !== 'string') throw new TypeError('Expected a badge string')
    process.stdout.write(JSON.stringify(label))
  `, state], { encoding: 'utf8', timeout: 3000, maxBuffer: 1024 })
  if (result.error) throw result.error
  strictEqual(result.status, 0)
  strictEqual(result.stdout, JSON.stringify(expected), state)
}
