'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { whenOpen } from './gate'
/** Each child is one line. The lines rise one after the other once the page is free. */
export default function Headline({ lines, className = '', as: T = 'h1' }: { lines: React.ReactNode[]; className?: string; as?: 'h1' | 'h2' }) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const ls = ref.current!.querySelectorAll('.ln')
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { gsap.set(ls, { opacity: 1 }); return }
    return whenOpen(() => { gsap.fromTo(ls, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1 }) })
  }, [])
  return <T ref={ref} className={`hl ${className}`}>{lines.map((l, i) => <span className="ln" key={i}>{l}{' '}</span>)}</T>
}
