// Hand-placed diagrams. Boxes are [x, y, w, label, second line, strong?]; edges join two boxes.
type N = [number, number, number, string, string?, boolean?]
const H = 62
const D: Record<string, { w: number; h: number; title: string; n: N[]; e: [number, number][] }> = {
  vaultos: { w: 760, h: 440, title: 'Chain of trust: firmware, signed kernel, verified system, TPM, encrypted disk, model in sealed memory, sandbox, gateway, desktop', n: [
    [20, 30, 200, 'Secure Boot', 'our own keys'], [280, 30, 200, 'Signed kernel', 'nothing else starts'], [540, 30, 200, 'dm-verity', 'system unchanged'],
    [540, 185, 200, 'TPM 2.0', 'version + PIN', true], [280, 185, 200, 'Encrypted disk', 'LUKS2'], [20, 185, 200, 'The model', 'sealed memory', true],
    [20, 340, 200, 'Sandbox', 'no network, no files'], [280, 340, 200, 'Gateway', 'roles and limits'], [540, 340, 200, 'Desktop', 'seven apps']],
    e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]] },
  jellstrip: { w: 760, h: 440, title: 'Phone and laptop reach Caddy through Tailscale; Docker services run on Proxmox; AdGuard and Unbound answer names', n: [
    [20, 30, 170, 'Phone'], [20, 125, 170, 'Laptop'], [270, 77, 200, 'Tailscale', 'private network', true], [550, 77, 190, 'Caddy', 'login for all'],
    [270, 200, 200, 'AdGuard', '+ Unbound: names'], [20, 340, 170, 'Media', '+ photos'], [205, 340, 170, 'Git', '+ messages'], [390, 340, 170, 'Search', '+ AI'], [575, 340, 165, 'Backups', '+ alerts']],
    e: [[0, 2], [1, 2], [2, 3], [2, 4]] },
  peanut: { w: 760, h: 440, title: 'A request goes through router, policy, approval, tools, verification and the audit trail; the model only proposes', n: [
    [20, 30, 200, 'Client', 'any chat app'], [280, 30, 200, 'Router', 'LLM only proposes'], [540, 30, 200, 'Policy', 'R0 to R4, deny first', true],
    [540, 185, 200, 'Approval', 'one exact action', true], [280, 185, 200, 'Tools', '17 MCP providers'], [20, 185, 200, 'Verification', 'without the model'], [20, 340, 720, 'Audit trail', 'every action, every decision']],
    e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]] },
  adiyt: { w: 760, h: 440, title: 'Browser, Android and TV apps talk to one server, which uses Invidious and Navidrome', n: [
    [20, 40, 190, 'Browser', 'PWA'], [20, 185, 190, 'Android', 'Kotlin, Compose'], [20, 330, 190, 'TV', 'native'], [300, 185, 180, 'One server', 'one history', true], [560, 100, 180, 'Invidious', 'video'], [560, 270, 180, 'Navidrome', 'music']],
    e: [[0, 3], [1, 3], [2, 3], [3, 4], [3, 5]] },
  motorguard: { w: 760, h: 440, title: 'A setpoint goes through control and limiter to the motor; the fault layer can cut the power', n: [
    [20, 90, 170, 'Setpoint'], [230, 90, 160, 'Control', 'every 5 ms'], [430, 90, 160, 'Limiter', 'safe current'], [630, 90, 110, 'Motor'], [230, 290, 360, 'Fault protection', 'current, heat, stall: cut the power', true], [20, 290, 170, 'Person', 'approves restart']],
    e: [[0, 1], [1, 2], [2, 3], [4, 2], [5, 4]] },
  phantom: { w: 760, h: 440, title: 'Seven photodiodes feed an amplifier and controller, which drives infrared and visible LEDs', n: [
    [20, 80, 190, '6 photodiodes', 'look for infrared'], [20, 270, 190, '1 photodiode', 'surroundings'], [270, 175, 200, 'ATmega328P', 'compares, 3 in a row', true], [540, 80, 200, 'IR LEDs', '850 nm'], [540, 270, 200, 'White LEDs', 'visible']],
    e: [[0, 2], [1, 2], [2, 3], [2, 4]] },
  aura: { w: 760, h: 440, title: 'Wi-Fi music goes through the ESP8266 and a converter; Bluetooth and optical go directly; a selector feeds the amplifier', n: [
    [20, 70, 170, 'Wi-Fi music', 'server sound'], [225, 70, 160, 'ESP8266', 'streams'], [20, 290, 170, 'Bluetooth', '+ optical'], [425, 180, 150, 'Selector', 'no clicks', true], [615, 180, 125, 'Amp', '2 × 50 W'], [425, 340, 150, 'UNO R4', 'decides']],
    e: [[0, 1], [1, 3], [2, 3], [3, 4], [5, 3]] },
  smartglove: { w: 760, h: 440, title: 'A motion sensor and two flex sensors feed the ESP32, which acts as a Bluetooth mouse', n: [
    [20, 80, 200, 'Motion sensor', 'moves the cursor'], [20, 270, 200, '2 flex sensors', 'click and scroll'], [290, 175, 190, 'ESP32', 'all on the glove', true], [560, 175, 180, 'Any computer', 'a normal mouse']],
    e: [[0, 2], [1, 2], [2, 3]] },
}
export default function Diagram({ d }: { d: string }) {
  const g = D[d]
  const line = ([a, b]: [number, number]) => {
    const [ax, ay, aw] = g.n[a], [bx, by, bw] = g.n[b], am = ay + H / 2, bm = by + H / 2
    if (bx >= ax + aw || ax >= bx + bw) { // side by side, with a step if the heights differ
      const x1 = bx > ax ? ax + aw : ax, x2 = bx > ax ? bx - 7 : bx + bw + 7, m = (x1 + x2) / 2
      return `M${x1} ${am}H${m}V${bm}H${x2}`
    }
    const lo = Math.max(ax, bx), hi = Math.min(ax + aw, bx + bw), x = (lo + hi) / 2
    return by > ay ? `M${x} ${ay + H}V${by - 7}` : `M${x} ${ay}V${by + H + 7}`
  }
  return <svg className="dia" viewBox={`0 0 ${g.w} ${g.h}`} role="img" aria-label={g.title}>
    <defs><marker id={`ar-${d}`} viewBox="0 0 8 8" refX="1" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L8 4L0 8z" fill="currentColor" /></marker></defs>
    {d === 'jellstrip' && <><rect x="6" y="300" width="748" height="126" className="zone" /><text x="20" y="324" className="ds">Proxmox + Docker, about 70 services</text><path d="M645 139V293" className="de" markerEnd={`url(#ar-${d})`} /></>}
    {g.e.map((e, i) => <path key={i} d={line(e)} className="de" markerEnd={`url(#ar-${d})`} />)}
    {g.n.map(([x, y, w, t, s, k], i) => <g key={i}><rect x={x} y={y} width={w} height={H} className={k ? 'dn k' : 'dn'} />
      <text x={x + w / 2} y={y + (s ? 27 : 38)} className={`dt ${k ? 'k' : ''} ${s ? 'two' : ''}`}>{t}</text>{s && <text x={x + w / 2} y={y + 48} className={k ? 'ds mid k' : 'ds mid'}>{s}</text>}</g>)}
  </svg>
}
