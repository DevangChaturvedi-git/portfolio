import Link from 'next/link'
import Headline from '@/components/Headline'
import Cover from '@/components/Cover'
import { Footer, Tape } from '@/components/bits'
import { works } from '@/content'
export const metadata = { title: 'Selected works' }
export default function Works() {
  return <><main id="main" className="page">
    <div className="ph"><Headline className="xl" lines={[<>Selected</>, <>works <Tape r={-3} className="big">{works.length} projects</Tape></>]} /><p className="rv">Operating systems, private AI, cloud and apps. Hardware and smaller builds are in the <Link href="/playground" className="ul">playground</Link>.</p></div>
    <div className="cards">{works.map((p, i) => <Link key={p.slug} href={`/projects/${p.slug}`} className={`card ${p.size}`} data-cursor="View">
      <div className="cimg rv"><Cover p={p} seed={i * 7 + 2} eager={i < 1} /></div>
      <div className="cap"><h2>{p.name}</h2><p>{p.line}</p><span className="lab">{p.type}</span></div></Link>)}</div>
  </main><Footer /></>
}
