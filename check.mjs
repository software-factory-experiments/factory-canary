import { strictEqual } from 'node:assert'
import { readFileSync } from 'node:fs'
import { badge } from './badge.mjs'

const issues = JSON.parse(readFileSync(new URL('./fixtures/issues.json', import.meta.url)))
const issue = issues.find(({ id }) => id === process.argv[2])
if (!issue) throw new Error('Choose passing or broken')
strictEqual(badge(issue.state), issue.expected, issue.title)
