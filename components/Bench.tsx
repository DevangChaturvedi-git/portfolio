'use client'
import Link from 'next/link'
import { useRef, useState } from 'react'
import Diagram from './Diagram'
import { Sheet, Tape } from './bits'
export default function Bench() {
  const box = useRef<HTMLDivElement>(null), [at, setAt] = useState(0)
  const scroll = () => { const b = box.current!; setAt(Math.round((b.scrollLeft / Math.max(1, b.scrollWidth - b.clientWidth)) * 2)) }
  return <><div className="bench" ref={box} onScroll={scroll}>
    <Link href="/projects/vaultos" className="it c" data-cursor="View" aria-label="VaultOS: an operating system that keeps a private LLM private">
      <Sheet seed={3} className="s1"><img className="shot" src="/img/w-sec.webp" alt="" width="1006" height="744" fetchPriority="high" /></Sheet>
      <Sheet seed={9} className="s2"><img className="shot" src="/img/w-chat.webp" alt="" width="1006" height="744" /></Sheet>
      <span className="note">runs a private LLM.<br />hard to steal.</span><span className="clear a" /><Tape r={-2} className="t1">VaultOS</Tape>
    </Link>
    <Link href="/projects/jellstrip" className="it l" data-cursor="View" aria-label="JellsTrip: my own cloud of about 70 services">
      <Sheet seed={17}><img className="shot" src="/img/j-crash.webp" alt="" width="1600" height="1040" /></Sheet><span className="scrawl">~70 services, one desktop</span><span className="clear a" /><Tape r={2} className="t1">JellsTrip</Tape>
    </Link>
    <Link href="/projects/peanut" className="it r" data-cursor="View" aria-label="Peanut: an AI control plane where the model only proposes">
      <Sheet seed={29}><Diagram d="peanut" /></Sheet><span className="scrawl">the model only proposes</span><span className="clear a" /><Tape r={-3} className="t1">Peanut</Tape>
    </Link>
  </div><div className="dots" aria-hidden="true">{[0, 1, 2].map(i => <i key={i} className={i === at ? 'on' : ''} />)}</div></>
}
