import Headline from '@/components/Headline'
import { Footer, Tape } from '@/components/bits'
import { about } from '@/content'
export const metadata = { title: 'About me' }
export default function About() {
  return <><main id="main" className="page">
    <div className="ph"><Headline className="lg" lines={[<span className="mu" key="n">Namaste, I’m Devang.</span>, <>I protect private AI,</>, <>and I run what I build.</>]} /></div>
    <div className="ab"><div className="por"><img className="frame" src="/img/portrait.webp" alt="Devang Chaturvedi, smiling, with a thumbs up" width="1000" height="1200" /><Tape r={-6}>Vellore, India</Tape></div>
      <div className="tx">{about.blocks.map((b, i) => <div className="rv" key={i}>{b.p.map((t, j) => <p key={j}>{t}</p>)}<p className="tl">{b.tl}</p></div>)}</div></div>
    <section className="ls"><h2 className="md">Experience</h2><dl>{about.exp.map(([d, t, x]) => <div className="rv" key={t}><dt>{t}<span className="lab">{d}</span></dt><dd>{x}</dd></div>)}</dl></section>
    <section className="ls"><h2 className="md">What I work with</h2><dl>{about.skills.map(([t, x]) => <div className="rv" key={t}><dt>{t}</dt><dd>{x}</dd></div>)}</dl></section>
  </main><Footer /></>
}
