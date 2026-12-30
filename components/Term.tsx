// Real output and real source, set as text so that it stays sharp and readable. Shortened only where "…" stands.
const T: Record<string, { title: string; lines: string[] }> = {
  motorguard: { title: 'test/i2t_tune.c', lines: ['=== stall at 100% duty ===', 'tick=   0 speed=0.000 current=0.500', 'tick=  20 speed=0.000 current=0.500', 'tick=  39 speed=0.000 current=0.500', '>>> TRIPPED at tick=39', '    commanded to run, not turning', '', '=== overload inject at 60% duty ===', 'tick=   0 speed=0.599 current=2.100', '…', 'tick= 260 speed=0.599 current=2.100', 'tick= 270 speed=0.599 current=2.100', '>>> TRIPPED at tick=270', '    I2t ceiling exceeded (sustained overload)'] },
  peanut: { title: 'pytest orchestration/test_orchestrator_2k.py', lines: ['test_policy PASSED', 'test_fail_closed PASSED', 'test_approval PASSED', 'test_security_text_ignored PASSED', 'test_security_no_direct_provider PASSED', 'test_security_capability_not_permission PASSED', 'test_security_invalid_proposal_no_exec PASSED', 'test_security_proposal_text_not_authority PASSED', 'test_determinism PASSED', '…', '16 passed in 3.90s'] },
  smartglove: { title: 'smartglove.ino', lines: ['bool leftBent  = (flexLeft  > FLEX_LEFT_THRESHOLD);', 'bool rightBent = (flexRight > FLEX_RIGHT_THRESHOLD);', '', '// both fingers bent: scroll', 'if (leftBent && rightBent) {', '  int scroll = gy / SCROLL_DIVISOR;', '  if (scroll != 0) bleMouse.move(0, 0, scroll);', '} else {', '  int moveX = gx / CURSOR_DIVISOR;', '  int moveY = gy / CURSOR_DIVISOR;', '  bleMouse.move(moveX, -moveY);', '  …', '}'] },
}
export default function Term({ d }: { d: string }) {
  const t = T[d]
  return <div className="term"><p>{t.title}</p><pre>{t.lines.map((l, i) => <span key={i} className={/TRIPPED|^\s{4}\S/.test(l) && d === 'motorguard' ? 'hot' : /^===|passed|^\/\//.test(l) ? 'dim' : ''}>{l.replace(' PASSED', '')}{l.includes(' PASSED') && <b> PASSED</b>}{'\n'}</span>)}</pre></div>
}
