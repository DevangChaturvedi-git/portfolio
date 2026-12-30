// Headlines wait until the sheet has left the page.
let covered = false
const waiting = new Set<() => void>()
export const isCovered = () => covered
export const cover = () => { covered = true }
export const uncover = () => { covered = false; waiting.forEach(f => f()); waiting.clear() }
export const whenOpen = (f: () => void) => { if (!covered) f(); else waiting.add(f); return () => { waiting.delete(f) } }
