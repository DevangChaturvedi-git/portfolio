'use client'
import { useEffect, useRef, useState } from 'react'
const S = [['v-pin', 'The PIN releases the key from the security chip'], ['v-chat', 'A private model answers, with no way out'], ['v-security-centre', 'Every check shows its evidence'], ['v-attack-lab', 'Attack it yourself'], ['v-activity-log', 'A log that shows if somebody edited it'], ['v-system-monitor', 'What runs, and as whom']]
export default function Reel() {
  const d = useRef<HTMLDialogElement>(null), [i, set] = useState(0), [on, setOn] = useState(false), [play, setPlay] = useState(true)
  useEffect(() => { if (!on || !play) return; const t = setTimeout(() => set((i + 1) % S.length), 3600); return () => clearTimeout(t) }, [on, i, play])
  const open = () => { set(0); setPlay(!matchMedia('(prefers-reduced-motion: reduce)').matches); setOn(true); d.current!.showModal() }
  return <><button className="play" onClick={open}><i aria-hidden="true" />See VaultOS in six pictures</button>
    <dialog ref={d} className="reel" onClose={() => setOn(false)} aria-label="VaultOS pictures">
      {on && <><img key={i} src={`/img/${S[i][0]}.webp`} alt={S[i][1]} width="1920" height="1080" />
      <div className="rb"><p>{i + 1} / {S.length} &nbsp; {S[i][1]}</p><div><button onClick={() => set((i + S.length - 1) % S.length)}>Back</button><button onClick={() => setPlay(!play)}>{play ? 'Pause' : 'Play'}</button><button onClick={() => set((i + 1) % S.length)}>Next</button><button onClick={() => d.current!.close()}>Close</button></div></div></>}
    </dialog></>
}
