#!/usr/bin/env python3
"""Builds the static portfolio (index + one page per project). Run: python3 build.py"""
import html, json, os
H = html.escape
GH = "https://github.com/DevangChaturvedi-git/"
EMAIL = "devangchaturvedi09@gmail.com"
LI = "https://www.linkedin.com/in/devang-chaturvedi-664399361"

P = [
 dict(slug="kavach", name="Kavach", cat="cloud", feat=True, tag="AI model protection · OS level",
  line="An OS-level vault for AI model weights: a machine can run the model without anyone on it — root included — being able to take it.",
  pts=["Model key bound to measured boot (Secure Boot + TPM 2.0 PCR 7/8/9/15), released once per boot then locked",
       "eBPF LSM “wall” in the kernel: no ptrace, /proc/mem, fd theft, signals or new eBPF from outside — even as root",
       "Decrypted only into sealed memory; model runs non-root in a private netns with Landlock + seccomp",
       "Owner key broker with remote revocation, TPM anti-rollback counter, TPM-signed remote attestation",
       "Anti-distillation gateway: API keys, rate/token budgets, logprob stripping, extraction alerts, hash-chained audit"],
  stats=[("32/32", "root attacks blocked"), ("0", "plaintext on disk"), ("1×", "key release per boot")],
  stack="Linux · eBPF/LSM · TPM 2.0 · systemd · Python · llama.cpp · Debian", repo="Kavach", demo="/kavach/",
  why="Built for an AI-security startup that needs to ship its model onto customer hardware without handing over the weights. Software-only, runs on any recent server; the honest limit (hypervisor RAM access) is documented and closes with SEV-SNP/TDX."),
 dict(slug="jellstrip", name="JellsTrip", cat="cloud", feat=True, tag="Self-hosted cloud · Proxmox",
  line="My own cloud on one budget desktop: ~70 containers replacing almost every cloud service I used, reachable only through a zero-trust network.",
  pts=["Proxmox VE host with LXC containers for DNS, Docker and printing; ~70 services in Docker Compose",
       "Tailscale (WireGuard) mesh, subnet router + exit node; nothing exposed except one purpose-built page",
       "Caddy reverse proxy with SSO, private DNS (AdGuard + Unbound), internal CA and service names",
       "Self-healing watchdog, server-side builds of my Android apps pushed to my phone as one-tap updates",
       "Security hardening pass: firewall chains per container, key rotation, audit of every exposed path"],
  stats=[("~70", "containers"), ("24/7", "uptime on home power"), ("0", "public ports but one")],
  stack="Proxmox · Docker · Tailscale · Caddy · AdGuard · Unbound · Linux · Bash", repo="JellsTrip",
  why="The platform everything else here runs on. It taught me operations the hard way: power cuts, IPv6 routing, upstream rate limits, certificate chains and keeping family-facing services up."),
 dict(slug="peanut", name="Peanut", cat="ai", feat=True, tag="AI control plane · agents",
  line="A self-hosted AI control plane where models only propose and deterministic components decide what actually happens.",
  pts=["Capability routing and model-tier routing without trusting the LLM to choose",
       "Default-deny policy engine with per-operation scoping; approvals bound to one exact action and expiring",
       "17 MCP providers (media, files, GitHub, search, homelab, memory) behind scoped read/write boundaries",
       "Independent verification of results and an audit trail for every action",
       "OpenAI-compatible API, so any client (Open WebUI, LibreChat) works out of the box"],
  stats=[("17", "MCP providers"), ("R0–R3", "risk tiers"), ("100%", "writes need approval")],
  stack="Python · FastAPI · MCP · Docker · OpenAI-compatible API", repo="Peanut",
  why="“Capability is not permission. An LLM is not an authority.” Peanut is my answer to agents that make the model the security boundary."),
 dict(slug="adi-yt", name="adi@yt", cat="cloud", feat=True, tag="Video + music apps · web, Android, TV",
  line="YouTube and YouTube Music in one app — browser, Android and TV — running on my own server with one history everywhere.",
  pts=["Web PWA, native Android app (Kotlin, Jetpack Compose) and native Android TV app sharing one account",
       "Video mode on Invidious with a recommendation engine, “not interested” learning and continue-watching",
       "Music mode on Navidrome + on-demand streaming, Automix crossfades, lyrics, radio and playlist import",
       "Play-on-any-device remote control, approval-gated sign-ups, OTA updates built on the server",
       "Used daily by me, my family and friends"],
  stats=[("3", "platforms"), ("1", "history everywhere"), ("0", "ads or tracking")],
  stack="JavaScript · Kotlin · Jetpack Compose · Python · Invidious · Navidrome", repo="adi-yt"),
 dict(slug="connect", name="JellsTrip Connect", cat="cloud", tag="Device ecosystem · Android + macOS",
  line="My Android phone, MacBook and TVs working together like Apple devices — notifications, calls, clipboard, AirPods, files — through a hub on my server.",
  pts=["Notification and call mirroring with inline reply and keyboard shortcuts", "Universal clipboard, Instant Hotspot over BLE, proximity lock, find & ring",
       "Native Android app and a macOS shell; “Send with JellsTrip” in every share sheet"],
  stack="Kotlin · Swift · Python · BLE · WebSockets", repo="jellstrip-apps"),
 dict(slug="civicedge", name="CivicEdge", cat="cloud", tag="Smart-city edge node · conference paper",
  line="A local-first edge node for smart-city IoT: data stays in the neighbourhood and only what a written policy permits leaves, recorded in a signed ledger.",
  pts=["MQTT over TLS with one identity per device", "Default-deny egress gateway enforcing a YAML policy, store-and-forward over WAN outages",
       "Signed, tamper-evident disclosure ledger residents can audit; 111 emulated devices"],
  stack="Python · MQTT · Docker · Ed25519", repo="CivicEdge"),
 dict(slug="device-hardening", name="device-hardening", cat="cloud", tag="Endpoint security",
  line="Locking down an Android phone (no root, bank/UPI apps intact) and a Mac: de-Google, debloat with rollback, privacy pass, all traffic through my own server.",
  pts=["~35 Google/Meta components disabled safely; debloat matched against UAD lists with rollback", "Mac: Touch ID sudo, stealth firewall, outbound filtering, hardened Firefox, exit-node fallback"],
  stack="ADB · Bash · macOS · Android", repo="device-hardening"),
 dict(slug="octorr", name="Octorr", cat="cloud", tag="Music backend · open-source fork",
  line="My fork of Octo as JellsTrip’s music backend: any Subsonic app can play songs I don’t own, streamed instantly through my own Invidious.",
  pts=["YouTube Music catalog as a search source merged into Subsonic search", "yt-dlp shim that streams non-library songs instantly instead of downloading first"],
  stack="C# · Python · yt-dlp · Subsonic API", repo="octorr"),
 dict(slug="motorguard", name="MotorGuard", cat="embedded", tag="STM32 protection engine · internship capstone",
  line="A load-agnostic protection and control engine for STM32: drives any load toward a setpoint without exceeding its safe rating and cuts power instantly on faults.",
  pts=["Three layers: PI + feedforward control, an always-on reactive fault engine and a proactive limiter",
       "Supervisor state machine with fault storage; restart only after explicit human approval", "Validated on an STM32F103C8 in Wokwi"],
  stack="C · STM32 HAL · Wokwi", repo="motorguard"),
 dict(slug="phantom", name="PHANTOM", cat="embedded", tag="Wearable IR sensing · patents filing",
  line="A glasses-mounted wearable that detects unauthorised IR-based imaging devices and deploys active photonic countermeasures.",
  pts=["Dual-channel passive photodiode detection with peak-hold pulse stretching", "Three-phase emission state machine with PRNG timing; split-rail power design",
       "Two provisional patents and a design registration in progress"],
  stack="ATmega328P · LM358 · ULN2003A · PCF8574 · LTspice", repo="PHANTOM"),
 dict(slug="aura", name="AURA", cat="embedded", tag="Distributed audio appliance",
  line="A hardened, always-on audio appliance unifying Wi-Fi streamed audio, Bluetooth and optical input into one amplification chain.",
  pts=["Dual-node design: Arduino UNO R4 orchestrator + ESP8266 audio pipe", "Network path with server-side DSP; hardware bypass under 5 ms for gaming"],
  stack="Arduino UNO R4 · ESP8266 · I2S DAC · MQTT · CamillaDSP", repo="AURA"),
 dict(slug="smartglove", name="SmartGlove", cat="embedded", tag="IoT wearable · BLE HID",
  line="A glove that turns hand movement and finger bends into cursor, click and scroll over Bluetooth — no companion software.",
  pts=["On-device sensor fusion and gesture classification on the ESP32", "Works on Windows, macOS, iOS and Android as a standard BLE mouse"],
  stack="ESP32 · MPU6050 · flex sensors · BLE HID", repo="SmartGlove"),
]
CATS = {"cloud": "Cloud & infrastructure", "ai": "AI systems", "embedded": "Embedded & IoT"}

FONTS = "".join(f'@font-face{{font-family:{f};src:url(/assets/{n}.woff2) format("woff2");font-weight:{w};font-display:swap}}'
                for f, n, w in [("Doto", "doto-latin-900-normal", 900), ("Doto", "doto-latin-700-normal", 700),
                                ("'Inter Tight'", "inter-tight-latin-400-normal", 400), ("'Inter Tight'", "inter-tight-latin-500-normal", 500),
                                ("'Inter Tight'", "inter-tight-latin-600-normal", 600), ("'Inter Tight'", "inter-tight-latin-700-normal", 700),
                                ("'JetBrains Mono'", "jetbrains-mono-latin-400-normal", 400), ("'JetBrains Mono'", "jetbrains-mono-latin-500-normal", 500)])
CSS = FONTS + """
:root{--bg0:#0d0820;--bg1:#170f33;--glass:rgba(38,26,82,.5);--glass2:rgba(52,37,110,.4);--line:rgba(206,190,255,.12);--line2:rgba(206,190,255,.22);
--ink:#f1ecff;--ink2:#c3b8e8;--dim:#958ac0;--lav:#cbb9ff;--lav2:#a58bff;--ok:#7dffb4;--call:#ff9a52;
--dot:"Doto",ui-monospace,monospace;--mono:"JetBrains Mono",ui-monospace,Menlo,monospace;--sans:"Inter Tight",ui-sans-serif,system-ui,sans-serif}
*{box-sizing:border-box;margin:0}html{background:var(--bg0);scroll-behavior:smooth}
body{color:var(--ink);font:16px/1.6 var(--sans);-webkit-font-smoothing:antialiased;min-height:100vh;
background:radial-gradient(900px 600px at 85% -5%,#3b2380 0,transparent 60%),radial-gradient(800px 700px at -10% 30%,#2a1766 0,transparent 55%),linear-gradient(180deg,var(--bg1),var(--bg0));background-attachment:fixed}
body:before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.3;background-image:radial-gradient(rgba(203,185,255,.16) 1px,transparent 1.2px);background-size:22px 22px;mask-image:linear-gradient(180deg,#000,transparent 70%)}
a{color:inherit}.wrap{max-width:1180px;margin:0 auto;padding:0 28px;position:relative}
.top{position:sticky;top:0;z-index:10;padding:16px 0}.top:before{content:"";position:absolute;inset:0;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);background:linear-gradient(180deg,rgba(13,8,32,.8),rgba(13,8,32,.25));mask-image:linear-gradient(180deg,#000 60%,transparent);z-index:-1}
.bar{display:flex;align-items:center;gap:22px}.logo{font:900 22px var(--dot);letter-spacing:1px;text-decoration:none}.logo b{color:var(--lav)}
.nav{display:flex;gap:20px;margin-left:auto;font:500 12px var(--mono);letter-spacing:1.6px;text-transform:uppercase}.nav a{text-decoration:none;color:var(--ink2)}.nav a:hover{color:var(--lav)}
.lab{font:500 12px var(--mono);letter-spacing:2.4px;text-transform:uppercase;color:var(--lav)}
.hero{padding:90px 0 70px}.hero h1{font:900 clamp(56px,10vw,128px)/.92 var(--dot);letter-spacing:2px;margin:22px 0 24px}
.hero p.l{font:500 clamp(20px,2.4vw,26px)/1.4 var(--sans);max-width:760px}.hero p.l em{font-style:normal;color:var(--lav)}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:30px}.chip{font:500 12.5px var(--mono);padding:8px 14px;border-radius:999px;border:1px solid var(--line2);color:var(--ink2);text-decoration:none;display:inline-flex;gap:8px;align-items:center}
.chip.on{background:var(--lav);color:#170f33;border-color:var(--lav);font-weight:500}.chip:hover{border-color:var(--lav)}
.led{width:8px;height:8px;border-radius:50%;background:var(--ok);box-shadow:0 0 10px var(--ok);display:inline-block}
.sec{padding:56px 0}.sech{display:flex;align-items:baseline;gap:14px;margin-bottom:26px}.sech h2{font:600 30px var(--sans);letter-spacing:-.5px}.sech .lab{color:var(--lav2)}
.card{background:linear-gradient(180deg,var(--glass2),var(--glass));border:1px solid var(--line);border-radius:22px;padding:28px;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:inset 0 1px 0 rgba(255,255,255,.05)}
.feat{display:grid;grid-template-columns:repeat(2,1fr);gap:20px}.feat .card{display:flex;flex-direction:column;gap:12px;text-decoration:none;transition:transform .25s,border-color .25s}
.feat .card:hover,.grid .card:hover{transform:translateY(-3px);border-color:var(--line2)}
.card h3{font:900 34px/1 var(--dot);letter-spacing:.5px}.card .tag{font:500 11.5px var(--mono);letter-spacing:1.8px;text-transform:uppercase;color:var(--dim)}
.card p{color:var(--ink2);font-size:15.5px}.stats{display:flex;gap:22px;margin-top:auto;padding-top:10px}.stats b{display:block;font:900 26px var(--dot);color:var(--lav)}.stats span{font:500 11px var(--mono);color:var(--dim);letter-spacing:1px;text-transform:uppercase}
.go{font:500 12px var(--mono);color:var(--lav);letter-spacing:1.4px;text-transform:uppercase}
.k{border-color:rgba(125,255,180,.35)}.k h3{color:#fff}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.grid .card{text-decoration:none;display:flex;flex-direction:column;gap:10px;padding:24px;transition:transform .25s,border-color .25s}.grid .card h3{font-size:26px}
.stack{font:12px var(--mono);color:var(--dim);margin-top:auto}
.skills{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.skills ul{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.skills li{font:12.5px var(--mono);padding:6px 11px;border-radius:9px;background:rgba(12,7,30,.5);border:1px solid var(--line);color:var(--ink2)}
.tl{display:grid;gap:14px}.tl .card{display:grid;grid-template-columns:200px 1fr;gap:20px}.tl .when{font:500 12px var(--mono);color:var(--dim);letter-spacing:1px;text-transform:uppercase}.tl h3{font:600 20px var(--sans)}
.contact{display:grid;grid-template-columns:1.2fr .8fr;gap:20px;align-items:center}.contact h2{font:900 clamp(40px,6vw,72px)/1 var(--dot)}
.btn{display:inline-flex;gap:10px;align-items:center;padding:14px 20px;border-radius:14px;background:var(--lav);color:#170f33;font:600 13px var(--mono);letter-spacing:1.2px;text-transform:uppercase;text-decoration:none}
.btn.g{background:transparent;color:var(--lav);border:1px solid var(--line2)}
footer{padding:40px 0 60px;font:500 11.5px var(--mono);color:var(--dim);letter-spacing:1.4px;text-transform:uppercase;display:flex;justify-content:space-between;border-top:1px solid var(--line);margin-top:30px}
.pp h1{font:900 clamp(56px,9vw,104px)/.95 var(--dot);margin:18px 0 18px}.pp .l{font:500 22px/1.45 var(--sans);max-width:820px}
.pp ul.pts{list-style:none;padding:0;display:grid;gap:12px;margin-top:8px}.pp ul.pts li{padding:16px 18px;border-radius:16px;background:var(--glass);border:1px solid var(--line);color:var(--ink2);display:flex;gap:14px}
.pp ul.pts li:before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:var(--lav);margin-top:9px}
.two{display:grid;grid-template-columns:1.4fr .6fr;gap:22px;margin-top:34px}.side dl{display:grid;gap:14px}.side dt{font:500 11px var(--mono);letter-spacing:1.8px;text-transform:uppercase;color:var(--dim)}.side dd{color:var(--ink2);font-size:15px}
@media(max-width:900px){.feat,.grid,.skills,.contact,.two{grid-template-columns:1fr}.nav{display:none}.tl .card{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
"""
def page(title, body, desc="Devang Chaturvedi — cloud infrastructure, embedded systems and AI."):
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{H(title)}</title><meta name="description" content="{H(desc)}"><meta property="og:title" content="{H(title)}"><meta property="og:description" content="{H(desc)}">
<meta name="theme-color" content="#120b2a"><link rel="icon" href="/assets/icon.svg"><style>{CSS}</style></head><body>
<div class="wrap"><div class="top"><div class="bar"><a class="logo" href="/">devang<b>@</b>cloud</a><nav class="nav"><a href="/#work">Work</a><a href="/#skills">Skills</a><a href="/#experience">Experience</a><a href="/kavach/">Kavach demo</a><a href="/#contact">Contact</a></nav></div></div>
{body}
<footer><span>Devang Chaturvedi · VIT Vellore</span><span><a href="{GH}DevangChaturvedi-git" style="text-decoration:none">GitHub</a> · <a href="{LI}" style="text-decoration:none">LinkedIn</a> · <a href="mailto:{EMAIL}" style="text-decoration:none">Email</a></span></footer></div></body></html>"""

def stats(p):
    return '<div class="stats">' + "".join(f"<div><b>{H(a)}</b><span>{H(b)}</span></div>" for a, b in p.get("stats", [])) + "</div>" if p.get("stats") else ""

feat = "".join(f'<a class="card{" k" if p["slug"] == "kavach" else ""}" href="/projects/{p["slug"]}"><div class="tag">{H(p["tag"])}</div><h3>{H(p["name"])}</h3><p>{H(p["line"])}</p>{stats(p)}<div class="go">{"Live demo + details →" if p.get("demo") else "Details →"}</div></a>' for p in P if p.get("feat"))
more = "".join(f'<a class="card" href="/projects/{p["slug"]}"><div class="tag">{H(CATS[p["cat"]])} · {H(p["tag"])}</div><h3>{H(p["name"])}</h3><p>{H(p["line"])}</p><div class="stack">{H(p["stack"])}</div></a>' for p in P if not p.get("feat"))
SK = [("Cloud & infrastructure", "Linux Proxmox Docker Docker&nbsp;Compose Tailscale WireGuard Caddy Nginx DNS TLS/PKI systemd Bash Git CI/CD Networking AWS&nbsp;(learning)"),
      ("Security & AI systems", "eBPF/LSM TPM&nbsp;2.0 Secure&nbsp;Boot Landlock seccomp Zero-trust Threat&nbsp;modelling MCP LLM&nbsp;agents llama.cpp Python FastAPI"),
      ("Embedded & apps", "C C++ STM32 ESP32 Arduino MQTT BLE Kotlin Jetpack&nbsp;Compose Swift JavaScript")]
skills = "".join(f'<div class="card"><div class="lab">{H(t)}</div><ul>' + "".join(f"<li>{w}</li>" for w in ws.split()) + "</ul></div>" for t, ws in SK)
idx = f"""
<section class="hero"><div class="lab"><span class="led"></span>&nbsp; Open to cloud infrastructure roles · 2027</div>
<h1>DEVANG<br>CHATURVEDI</h1>
<p class="l">I build infrastructure that runs <em>24/7</em> and is <em>secure by design</em> — a self-hosted cloud of ~70 services, an AI control plane that won’t act without permission, and an OS-level vault for AI models.</p>
<div class="chips"><a class="chip on" href="/kavach/">▶ Try the Kavach demo</a><a class="chip" href="{GH}DevangChaturvedi-git">GitHub</a><a class="chip" href="{LI}">LinkedIn</a><a class="chip" href="mailto:{EMAIL}">{EMAIL}</a><span class="chip">B.Tech CSE (IoT) · VIT Vellore</span></div></section>
<section class="sec" id="work"><div class="sech"><span class="lab">01</span><h2>Featured work</h2></div><div class="feat">{feat}</div></section>
<section class="sec"><div class="sech"><span class="lab">02</span><h2>More projects</h2></div><div class="grid">{more}</div></section>
<section class="sec" id="skills"><div class="sech"><span class="lab">03</span><h2>Skills</h2></div><div class="skills">{skills}</div></section>
<section class="sec" id="experience"><div class="sech"><span class="lab">04</span><h2>Experience</h2></div><div class="tl">
<div class="card"><div class="when">Aug – Sep 2026</div><div><h3>Embedded Systems Intern · Aenexz Tech Pvt. Ltd.</h3><p style="color:var(--ink2)">Delivered MotorGuard, a load-agnostic STM32 protection and control engine, as the internship capstone.</p></div></div>
<div class="card"><div class="when">2023 – 2027</div><div><h3>B.Tech Computer Science (IoT) · VIT Vellore</h3><p style="color:var(--ink2)">Two provisional patents and a design registration in progress (PHANTOM). CivicEdge written up as a conference paper.</p></div></div>
</div></section>
<section class="sec" id="contact"><div class="card contact"><div><div class="lab">05 — contact</div><h2 style="margin-top:16px">Let’s build<br>something solid.</h2></div>
<div style="display:grid;gap:12px"><a class="btn" href="mailto:{EMAIL}">Email me</a><a class="btn g" href="{LI}">LinkedIn</a><a class="btn g" href="{GH}DevangChaturvedi-git">GitHub</a></div></div></section>"""
os.makedirs("projects", exist_ok=True)
open("index.html", "w").write(page("Devang Chaturvedi — Cloud infrastructure engineer", idx))
for p in P:
    demo = f'<a class="btn" href="{p["demo"]}">▶ Live demo</a>' if p.get("demo") else ""
    why = f'<div class="card" style="margin-top:22px"><div class="lab">why it exists</div><p style="color:var(--ink2);margin-top:10px">{H(p["why"])}</p></div>' if p.get("why") else ""
    body = f"""<section class="hero pp" style="padding-bottom:20px"><div class="lab"><a href="/#work" style="text-decoration:none">← work</a> · {H(CATS[p["cat"]])}</div>
<h1>{H(p["name"])}</h1><p class="l">{H(p["line"])}</p>{stats(p)}
<div class="chips">{demo}<a class="btn g" href="{GH}{p["repo"]}">Source on GitHub</a></div></section>
<div class="two"><div><div class="lab" style="margin-bottom:14px">what it does</div><ul class="pts">{''.join(f"<li>{H(x)}</li>" for x in p["pts"])}</ul>{why}</div>
<div class="card side"><dl><dt>area</dt><dd>{H(p["tag"])}</dd><dt>stack</dt><dd>{H(p["stack"])}</dd><dt>code</dt><dd><a href="{GH}{p["repo"]}">github.com/…/{H(p["repo"])}</a></dd></dl></div></div>"""
    open(f"projects/{p['slug']}.html", "w").write(page(f"{p['name']} — Devang Chaturvedi", body, p["line"]))
print("built", len(P), "project pages")
