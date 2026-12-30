'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { cover, uncover } from './gate'
import { Mono } from './bits'
/** First visit of a session only. The class `first` is set before the first paint in layout.tsx. */
if (typeof document !== 'undefined' && document.documentElement.classList.contains('first')) cover()
export default function Loader() {
  const box = useRef<HTMLDivElement>(null), pc = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const h = document.documentElement
    if (!h.classList.contains('first')) return
    const n = { v: 0 }, end = () => { try { sessionStorage.setItem('seen', '1') } catch {} h.classList.remove('first'); uncover() }
    const tl = gsap.timeline({ onComplete: end })
      .to(n, { v: 100, duration: 1.5, ease: 'power2.inOut', onUpdate: () => { if (pc.current) pc.current.textContent = String(Math.round(n.v)).padStart(2, '0') } })
      .fromTo(box.current!.querySelector('path'), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' }, 0)
      .to(box.current, { yPercent: -100, duration: 0.5, ease: 'power3.in' }, 1.65)
    const skip = () => tl.timeScale(6)
    addEventListener('keydown', skip); addEventListener('pointerdown', skip)
    return () => { removeEventListener('keydown', skip); removeEventListener('pointerdown', skip); tl.kill() }
  }, [])
  return <div ref={box} className="loader" aria-hidden="true"><Mono /><p><span>Devang Chaturvedi</span><span className="pc"><span ref={pc}>00</span>%</span></p></div>
}
