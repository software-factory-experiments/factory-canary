# Badge repair

For the synthetic failed-build task, edit only `badge.mjs`. Preserve the
Ready label and the Pending fallback. Keep the fixtures, checks and factory
configuration unchanged. Run `make check-fast` in the offline worker with
the operator-supplied toolchain. No installation or network is required.

Keep the single `export function badge(state)` declaration. Use only the
state parameter, simple quoted alphabetic strings, strict comparisons,
if/else, switch, return or ternary expressions and // comments. The verifier
rejects other JavaScript before loading the module.
