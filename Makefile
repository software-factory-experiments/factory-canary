.PHONY: check-fast
check-fast:
	node check.mjs passing
	node check.mjs broken
	node --input-type=module -e "import { strictEqual } from 'node:assert'; import { badge } from './badge.mjs'; strictEqual(badge('unknown'), 'Pending')"
