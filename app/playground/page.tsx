import Link from 'next/link'
import Headline from '@/components/Headline'
import Cover from '@/components/Cover'
import { Footer, Sheet } from '@/components/bits'
import { projects, small } from '@/content'
export const metadata = { title: 'Playground' }
export default function Playground() {
  const b = projects.filter(p => p.bench)
  return <><main id="main" className="page">
    <div className="ph"><Headline className="lg" lines={[<>The workbench:</>, <span className="mu" key="a">hardware, small tools</span>, <span className="mu" key="b">and things in progress</span>]} /></div>
    <div className="mas">
      {b.map((p, i) => <Link key={p.slug} href={`/projects/${p.slug}`} className="pi rv" data-cursor="View"><Cover p={p} seed={i * 5 + 40} /><h2>{p.name}</h2><p>{p.line}</p></Link>)}
      {small.map((s, i) => <a key={s.name} href={s.href} className="pi rv" data-cursor="Code"><Sheet seed={70 + i} className="txt"><span>{s.name}</span></Sheet><p>{s.line}</p></a>)}
      <figure className="pi rv"><Sheet seed={81} className="cc"><img className="shot" loading="lazy" src="/img/palette-timezones.webp" alt="The a@ launcher showing the time in Tokyo" width="1520" height="1120" /></Sheet><figcaption>a@, my macOS launcher, answering “time in tokyo”.</figcaption></figure>
    </div>
  </main><Footer /></>
}
