import Link from 'next/link'
import Headline from '@/components/Headline'
import Bench from '@/components/Bench'
import Reel from '@/components/Reel'
import Loader from '@/components/Loader'
import { Tape } from '@/components/bits'
import { me } from '@/content'
export default function Home() {
  return <><Loader /><main id="main" className="home">
    <div className="top"><Headline lines={[<>I build systems that</>, <>keep running <span className="pulse" aria-hidden="true"><svg viewBox="0 0 120 40"><path d="M0 20H34L44 6L58 36L68 20H120" /></svg></span></>, <>and keep <Tape r={-2}>secrets</Tape></>]} />
      <div className="intro"><p>Private AI, security and infrastructure. My main project is VaultOS, an operating system for a private LLM.</p><Reel /><p className="lab">Open to internships and full-time roles.<br />Graduating in 2027.</p></div></div>
    <Bench />
    <div className="bar"><a href={me.github}>GitHub</a><a href={me.linkedin}>LinkedIn</a><a href={`mailto:${me.email}`}>Email</a><Link className="demo" href="/projects/vaultos">Read about VaultOS</Link></div>
  </main></>
}
