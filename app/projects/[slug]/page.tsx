import Link from 'next/link'
import Headline from '@/components/Headline'
import Cover from '@/components/Cover'
import Diagram from '@/components/Diagram'
import Term from '@/components/Term'
import Chart from '@/components/Chart'
import SideNav from '@/components/SideNav'
import { Footer, Sheet } from '@/components/bits'
import { bySlug, projects, works, type Block } from '@/content'
export const dynamicParams = false
export const generateStaticParams = () => projects.map(p => ({ slug: p.slug }))
type P = { params: Promise<{ slug: string }> }
export async function generateMetadata({ params }: P) { const p = bySlug((await params).slug); return { title: p.name, description: p.line } }
const id = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, '-')
function Show({ b, n }: { b: Block; n: number }) {
  if (b.t === 'text') return <section id={id(b.h)} className="blk rv"><h2>{b.h}</h2><div>{b.p.map(t => <p key={t}>{t}</p>)}{b.list && <ul>{b.list.map(l => <li key={l}>{l}</li>)}</ul>}</div></section>
  if (b.t === 'facts') return <section id={id(b.h)} className="blk rv"><h2>{b.h}</h2><div><dl className="facts">{b.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>{b.note && <p className="lab">{b.note}</p>}</div></section>
  if (b.t === 'term' || b.t === 'chart') return <figure className="fig rv"><Sheet seed={n + 60} className="cd">{b.t === 'term' ? <Term d={b.d} /> : <Chart />}</Sheet>{b.cap && <figcaption>{b.cap}</figcaption>}</figure>
  if (b.t === 'dia') return <figure className="fig rv"><Sheet seed={n + 90} className="cd"><Diagram d={b.d} /></Sheet>{b.cap && <figcaption>{b.cap}</figcaption>}</figure>
  return <figure className={`fig rv ${b.kind ?? 'full'}`}><img src={b.src} alt={b.alt} loading="lazy" />{b.src2 && <img src={b.src2} alt={b.alt2} loading="lazy" />}{b.cap && <figcaption>{b.cap}</figcaption>}</figure>
}
export default async function Page({ params }: P) {
  const p = bySlug((await params).slug), pool = p.bench ? projects.filter(x => x.bench) : works
  const next = pool[(pool.indexOf(p) + 1) % pool.length]
  const c = p.cover // what the cover already shows is not repeated below
  const blocks = p.blocks.filter(b => !(b.t === 'dia' && b.d === c.dia) && !(b.t === 'term' && b.d === c.term) && !(b.t === 'chart' && c.chart))
  const items = blocks.flatMap(b => (b.t === 'text' || b.t === 'facts') ? [{ id: id(b.h), t: b.h }] : [])
  return <><main id="main" className="page proj">
    <p className="pn">{p.name}</p><Headline className="lg" lines={p.head} />
    <div className="hero"><Cover p={p} seed={5} eager /></div>
    <div className="meta"><p className="lead">{p.line}</p><dl><div><dt>My part</dt><dd>{p.role}</dd></div><div><dt>Built with</dt><dd>{p.stack}</dd></div></dl>
      <div className="btns"><a className="tapebtn" href={p.repo}>Read the code</a></div></div>
    {blocks.map((b, i) => <Show key={i} b={b} n={i} />)}
    <Link id="end" className="next" href={`/projects/${next.slug}`} data-cursor="Next"><span className="lab">Next project</span><span>{next.name}</span></Link>
    <SideNav items={items} />
  </main><Footer /></>
}
