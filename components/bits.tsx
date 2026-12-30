import { me } from '@/content'
import { tornClip } from './torn'
import Link from 'next/link'
export const Tape = ({ children, r = 0, className = '' }: { children: React.ReactNode; r?: number; className?: string }) => <span className={`tape ${className}`} style={{ rotate: r + 'deg' }}>{children}</span>
export const Sheet = ({ seed, children, className = '', style }: { seed: number; children: React.ReactNode; className?: string; style?: React.CSSProperties }) =>
  <div className={`shw ${className}`} style={style}><div className="fib" style={{ clipPath: tornClip(seed + 50, 5) }} /><div className="pad" style={{ clipPath: tornClip(seed, 9) }}>{children}</div></div>
export const Mono = () => <svg className="dc" viewBox="0 0 220 120" fill="none" aria-hidden="true"><path pathLength="100" d="M12 104V16H52C82 16 100 34 100 60S82 104 52 104H12M208 34C198 22 185 16 170 16C144 16 126 34 126 60S144 104 170 104C185 104 198 98 208 86" /></svg>
export function Footer() {
  return <footer className="foot"><div className="fin">
    <div className="fc"><div><p className="lab">Write to me</p><a className="big" href={`mailto:${me.email}`}>{me.email}</a></div>
      <div><p className="lab">Pages</p><Link href="/">Home</Link><Link href="/selected-works">Selected works</Link><Link href="/about-me">About me</Link><Link href="/playground">Playground</Link></div>
      <div><p className="lab">Elsewhere</p><a href={me.github}>GitHub</a><a href={me.linkedin}>LinkedIn</a><a href={me.resume} target="_blank">Resume</a></div></div>
    <a className="lets" href={`mailto:${me.email}`} data-cursor="Write">Let’s build<br />something solid</a>
    <p className="lab end">© 2026 Devang Chaturvedi. Designed and built by me.</p><Mono />
  </div></footer>
}
