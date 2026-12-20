# factory-canary
Synthetic Next.js canary for the software factory

## Synthetic issue fixtures

Run with Node.js 22 from this checkout. No dependency installation or network access is needed.

- `node check.mjs passing` must succeed.
- `node check.mjs broken` must fail because the badge returns Pending for a failed build. The exercise is to display Failed while preserving Ready and the default Pending state.

The fixture IDs are local. These checks do not create GitHub issues or require a running Next.js server.
