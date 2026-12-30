import { flushSync } from 'react-dom'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Runs a state change as a view transition where the browser can and the visitor has not asked for less motion. */
export function morph(change: () => void, after?: () => void) {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
  const run = () => { flushSync(change); after?.() }
  if (!doc.startViewTransition || calm()) run()
  else doc.startViewTransition(run)
}
