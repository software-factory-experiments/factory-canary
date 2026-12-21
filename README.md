# factory-canary
Synthetic Next.js canary for the software factory

## Synthetic issue fixtures

Run with Node.js 24.24.0 from this checkout. No dependency installation or network access is needed.

- `node check.mjs passing` must succeed.
- `node check.mjs broken` must fail because the badge returns Pending for a failed build. The exercise is to display Failed while preserving Ready and the default Pending state.

The fixture IDs are local. These checks do not create GitHub issues or require a running Next.js server.

## Requesting a factory task

Open a new issue using **Factory task v1**. Fill in all six fields and enter
None if there are no dependencies. Keep the section headings intact. This is
a public repository, so use synthetic data and omit secrets and private details.

Only the owner can authorize work by applying `factory:ready` after review.
Changing requirements requires another review and a fresh label application.
Comments alone cannot approve a task.

The factory runs `make check-fast` with GNU make 4.4.1 and Node.js 24.24.0. It checks
Ready, Failed and the Pending fallback. The original Failed assertion is
intentionally red until the badge exercise is completed. The command in
`factory.yml` requires separate operator approval.

The two direct commands above are fixture diagnostics only. The worker
uses `verify.mjs` to enforce the restricted syntax in `AGENTS.md` before
importing the badge. It checks each child process and compares the exact
returned label in the parent. An empty successful exit cannot pass.
