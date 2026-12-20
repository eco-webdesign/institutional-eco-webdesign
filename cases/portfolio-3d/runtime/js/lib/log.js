export function report(scope, error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.warn('[Eco • ' + scope + ']', reason);
  document.dispatchEvent(new CustomEvent('eco:diagnostico', { detail: { scope, reason } }));
}
