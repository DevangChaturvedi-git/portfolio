'use client'
import { useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import gsap from 'gsap'
import Lenis from 'lenis'
import { me } from '@/content'
import { cover, isCovered, uncover } from './gate'
import { seam } from './torn'

const LINKS = [['/selected-works', 'Selected works'], ['/about-me', 'About me'], ['/playground', 'Playground']]
const A = seam(11, -1), B = seam(11, 1), A2 = seam(23, -1, 15), B2 = seam(37, 1, 15)
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname(), router = useRouter()
  const left = useRef<SVGGElement>(null), right = useRef<SVGGElement>(null), svg = useRef<SVGSVGElement>(null)
  const dot = useRef<HTMLDivElement>(null), word = useRef<HTMLSpanElement>(null), lenis = useRef<Lenis | null>(null)
  const [menu, setMenu] = useState(false), [hidden, setHidden] = useState(false), busy = useRef(false)

  // Smooth scrolling, and a bar that leaves on the way down
  useEffect(() => {
    let last = 0, raf = 0
    const onScroll = () => { const y = scrollY; if (Math.abs(y - last) > 6) { setHidden(y > last && y > 120); last = y } }
    addEventListener('scroll', onScroll, { passive: true })
    if (!calm()) {
      const l = (lenis.current = new Lenis({ lerp: 0.09 }))
      const loop = (t: number) => { l.raf(t); raf = requestAnimationFrame(loop) }
      raf = requestAnimationFrame(loop)
    }
    return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); lenis.current?.destroy() }
  }, [])

  // The sheet: two torn halves meet over the page, and are ripped apart again
  const open = () => {
    gsap.timeline({ onComplete: () => { svg.current!.style.visibility = 'hidden'; busy.current = false } })
      .to(left.current, { x: -1700, y: -160, rotation: -5, duration: 0.62, ease: 'power3.in' }, 0.12)
      .to(right.current, { x: 1700, y: 160, rotation: 4, duration: 0.62, ease: 'power3.in' }, 0.12)
      .add(uncover, 0.5)
  }
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a')
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.origin !== location.origin) return
      if (/\.(pdf|html)$/.test(a.pathname) || (a.pathname === location.pathname && a.hash)) return
      e.preventDefault()
      setMenu(false)
      if (busy.current || a.pathname.replace(/\/$/, '') === location.pathname.replace(/\/$/, '')) return
      if (calm()) return router.push(a.pathname)
      busy.current = true; cover()
      svg.current!.style.visibility = 'visible'
      gsap.timeline({ onComplete: () => router.push(a.pathname) })
        .fromTo(left.current, { x: -1700, y: -160, rotation: -5 }, { x: 0, y: 0, rotation: 0, duration: 0.5, ease: 'power3.out' }, 0)
        .fromTo(right.current, { x: 1700, y: 160, rotation: 4 }, { x: 0, y: 0, rotation: 0, duration: 0.5, ease: 'power3.out' }, 0)
    }
    document.addEventListener('click', click, true)
    return () => document.removeEventListener('click', click, true)
  }, [router])

  useEffect(() => {
    if (isCovered() && busy.current) { lenis.current?.scrollTo(0, { immediate: true }); scrollTo(0, 0); setHidden(false); open() }
    lenis.current?.resize()
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
    document.querySelectorAll('.rv').forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [path])

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || calm()) return
    const d = dot.current!, x = gsap.quickTo(d, 'x', { duration: 0.5, ease: 'power3' }), y = gsap.quickTo(d, 'y', { duration: 0.5, ease: 'power3' })
    const move = (e: PointerEvent) => {
      x(e.clientX); y(e.clientY)
      const w = (e.target as Element).closest?.<HTMLElement>('[data-cursor]')?.dataset.cursor ?? ''
      d.style.opacity = '1'; d.classList.toggle('on', !!w)
      if (word.current!.textContent !== w && w) word.current!.textContent = w
    }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  }, [])

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [])

  const dark = path === '/'
  return <>
    <a className="skip" href="#main">Skip to the content</a>
    <header className={`nav ${dark ? 'dark' : ''} ${hidden ? 'up' : ''}`}>
      <Link href="/" className="brand"><i />Devang Chaturvedi</Link>
      <nav aria-label="Main">
        {LINKS.map(([h, t]) => <Link key={h} href={h} className="roll" aria-current={path.startsWith(h) || (h === '/selected-works' && path.startsWith('/projects')) ? 'page' : undefined}><Roll t={t} /></Link>)}
      </nav>
      <div className="end"><a href={me.resume} target="_blank" className="roll"><Roll t="Resume" /></a><a className="tapebtn" href={`mailto:${me.email}`}>Work with me</a></div>
    </header>
    <button className="menubtn" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
    <div id="menu" className={`menu ${menu ? 'open' : ''}`} inert={!menu}>
      <Link href="/">Home</Link>{LINKS.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}<a href={me.resume} target="_blank">Resume</a><a href={`mailto:${me.email}`}>Email</a>
    </div>
    <div id="page">{children}</div>
    <svg ref={svg} className="sheet" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g ref={left}><polygon points={A2} className="fibre" /><polygon points={A} className="tapefill" /></g>
      <g ref={right}><polygon points={B2} className="fibre" /><polygon points={B} className="tapefill" /></g>
    </svg>
    <div ref={dot} className="cursor" aria-hidden="true"><i /><span ref={word} /></div>
  </>
}
function Roll({ t }: { t: string }) {
  return <><span className="sr">{t}</span><span aria-hidden="true" className="r1">{[...t].map((c, i) => <b key={i} style={{ transitionDelay: i * 10 + 'ms' }} data-c={c === ' ' ? '\u00a0' : c}>{c === ' ' ? '\u00a0' : c}</b>)}</span></>
}
