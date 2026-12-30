'use client'
import { useEffect, useState } from 'react'
export default function SideNav({ items }: { items: { id: string; t: string }[] }) {
  const [on, setOn] = useState(-1)
  useEffect(() => {
    const f = () => { let k = -1; items.forEach((s, i) => { if (document.getElementById(s.id)!.getBoundingClientRect().top < innerHeight * 0.45) k = i }); const e = document.getElementById('end')!.getBoundingClientRect().top; setOn(e < innerHeight * 0.6 ? -1 : k) }
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [items])
  return <nav className={`side ${on >= 0 ? 'show' : ''}`} aria-label="Sections" inert={on < 0}>{items.map((s, i) => <a key={s.id} href={'#' + s.id} aria-current={i === on || undefined}><i style={{ width: i === on ? '3.4em' : Math.max(1.4, 2.4 - 0.25 * Math.abs(i - on)) + 'em' }} /><span>{s.t}</span></a>)}</nav>
}
