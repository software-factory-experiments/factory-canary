// The missing failed state is intentional. See fixtures/issues.json.
export function badge(state) {
  return state === 'ready' ? 'Ready' : 'Pending'
}
