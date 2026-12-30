import type { Project } from '@/content'
import Diagram from './Diagram'
import Term from './Term'
import Chart from './Chart'
import { Sheet } from './bits'
export default function Cover({ p, seed, eager }: { p: Project; seed: number; eager?: boolean }) {
  const c = p.cover, l = eager ? 'eager' : 'lazy'
  if (c.dia) return <Sheet seed={seed} className="cd"><Diagram d={c.dia} /></Sheet>
  if (c.chart) return <Sheet seed={seed} className="cd"><Chart /></Sheet>
  if (c.term) return <Sheet seed={seed} className="cd"><Term d={c.term} /></Sheet>
  if (c.front) return <div className="cf"><Sheet seed={seed} className="b"><img className="shot" loading={l} src={c.img} alt={c.alt} width="1920" height="1080" /></Sheet><Sheet seed={seed + 1} className="f"><img className="shot" loading={l} src={c.front} alt="" width="1010" height="745" /></Sheet></div>
  return <Sheet seed={seed} className={c.contain ? 'cc' : 'cw'}><img className="shot" loading={l} src={c.img} alt={c.alt} /></Sheet>
}
