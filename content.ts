// All text of the site lives here. Change it here and nowhere else.
export const me = {
  name: 'Devang Chaturvedi',
  email: 'devangchaturvedi09@gmail.com',
  github: 'https://github.com/DevangChaturvedi-git',
  linkedin: 'https://www.linkedin.com/in/devang-chaturvedi-664399361',
  resume: '/Devang_Chaturvedi_Resume.pdf',
}
const GH = me.github + '/'

export type Block =
  | { t: 'text'; id?: string; h: string; p: string[]; list?: string[] }
  | { t: 'img'; src: string; alt: string; cap?: string; kind?: 'full' | 'window' | 'pair'; src2?: string; alt2?: string }
  | { t: 'dia'; d: string; cap?: string }
  | { t: 'term'; d: string; cap?: string }
  | { t: 'chart'; cap?: string }
  | { t: 'facts'; id?: string; h: string; rows: [string, string][]; note?: string }

export type Project = {
  slug: string; name: string; year: string; cat: string; type: string; size: 'full' | 'half'
  head: string[]; line: string; role: string; stack: string; repo: string
  cover: { img?: string; alt?: string; front?: string; dia?: string; contain?: boolean; term?: string; chart?: boolean }
  blocks: Block[]; bench?: boolean
}

export const projects: Project[] = [
  {
    slug: 'vaultos', name: 'VaultOS', year: '2026', cat: 'Operating system for a private LLM', type: 'Security, AI, Linux', size: 'full',
    head: ['An operating system', 'that keeps a private', 'LLM private'],
    line: 'A Linux-based operating system that does one job: run a private language model and make it hard to steal.',
    role: 'Built in a team of two. My side: startup, key release, encryption, sandbox, gateway, updates and the build.',
    stack: 'Go, C++, Qt 6, Linux 6.18, Buildroot, TPM 2.0, dm-verity, LUKS2, Landlock, seccomp, llama.cpp', repo: GH + 'vaultos',
    cover: { img: '/img/v-security-centre.webp', alt: 'The VaultOS desktop with Security Centre open', front: '/img/w-chat.webp' },
    blocks: [
      { t: 'text', h: 'The problem', p: ['A company’s model is one file. Whoever copies the file owns the model.', 'Disk encryption alone does not help, because the machine has to decrypt the model to use it. So the real question is who gets the key, and when.'] },
      { t: 'img', kind: 'window', src: '/img/w-pin.webp', alt: 'VaultOS PIN screen: the PIN releases the encryption key from the TPM', cap: 'The first screen. Without the right PIN on an unchanged system, there is no key.' },
      { t: 'text', h: 'The chain of trust', p: ['Each step checks the next one before it hands over control. The security chip releases the key once per start, and only to a signed release at an allowed version with the right PIN.', 'The model is decrypted into sealed memory and never written to disk.'] },
      { t: 'dia', d: 'vaultos', cap: 'From power-on to an answer.' },
      { t: 'text', h: 'The desktop', p: ['VaultOS starts by itself into its own desktop with seven apps. It has no browser, no shell and no SSH.', 'The model answers fully offline at about 40 tokens a second on a laptop.'] },
      { t: 'img', src: '/img/v-chat.webp', alt: 'Chat app: a question about TPMs with its answer, 40.4 tokens per second', cap: 'Qwen3.5-2B, 4-bit, answering inside VaultOS.' },
      { t: 'text', h: 'Security Centre', p: ['Every line is measured on the running system and shows its evidence. If a check has no answer, it says so instead of showing green.'] },
      { t: 'img', src: '/img/w-sec.webp', alt: 'Security Centre with nine checks, one of them a warning', kind: 'window' },
      { t: 'text', h: 'Attack Lab', p: ['The protections are only worth something if somebody tries to break them. Attack Lab assumes that the model process was hacked and lets it try to reach keys, files and the network.'] },
      { t: 'img', src: '/img/w-attack.webp', alt: 'Attack Lab with the “Hacked LLM process” attack selected', kind: 'window' },
      { t: 'img', src: '/img/v-activity-log.webp', alt: 'Activity log with a wrong PIN marked as suspicious', cap: 'Each log entry includes the one before it, so an edit in the middle breaks the chain.' },
      { t: 'facts', h: 'What was tested', rows: [['12 + 3', 'of 16 attack scenarios blocked or detected. The last one, copying a VM together with its software TPM, succeeds as expected.'], ['254 / 254', 'break-out attempts by a hacked model, apps and gateway blocked, in ten rounds'], ['9 / 9', 'repeated attacks succeed once the protections are switched off, so the tests can really fail'], ['20 / 20', 'sudden power cuts survived'], ['1 = 1', 'two clean builds on two computers are identical, byte for byte']], note: 'Version 0.2.0, in QEMU on Apple silicon.' },
      { t: 'text', h: 'What the load test taught us', p: ['With two busy users, the model died after about eight minutes. The cause was llama.cpp’s prompt cache, which keeps earlier questions in memory. That used up the machine and kept users’ text longer than it should.', 'The cache is now off, and the model is the first process the kernel would stop, never the security services.'] },
      { t: 'text', h: 'Limits', p: ['No system is unbreakable, and this one is not claimed to be.'], list: ['Not tested on a physical machine yet. In a VM the TPM is only a file.', 'While the model runs, whoever controls the kernel can read it in memory.', 'Patient questioning can still copy some of the model’s behaviour. VaultOS limits and reports it.', 'No independent security review yet.'] },
    ],
  },
  {
    slug: 'jellstrip', name: 'JellsTrip', year: '2026', cat: 'Self-hosted cloud', type: 'Infrastructure, Security', size: 'half',
    head: ['My own cloud', 'on one budget', 'desktop'],
    line: 'About 70 containers that replace almost every cloud service I used, reached through a zero-trust network.',
    role: 'Everything: design, operation, hardening', stack: 'Proxmox, Docker Compose, Tailscale, Caddy, Authelia, AdGuard, Unbound, iptables, restic, Grafana', repo: GH + 'JellsTrip',
    cover: { img: '/img/j-crash.webp', alt: 'A monitor on my desk, full of kernel messages from the server' },
    blocks: [
      { t: 'text', h: 'What it does', p: ['Media, photos, Git, messaging, search and AI, all on one machine at home. Phones and laptops reach it through a private network. The only public endpoint is one isolated service.'] },
      { t: 'dia', d: 'jellstrip', cap: 'One way in, one place for names, one host.' },
      { t: 'img', kind: 'window', src: '/img/j-board.webp', alt: 'The server’s mainboard with its debug light on, between power cables', cap: 'Inside the server. The debug light says which part refuses to start.' },
      { t: 'text', h: 'Finding my own mistakes', p: ['I audited 68 containers. 41 were open on every network interface and 13 sites had no login.', 'I segmented the network in steps: first watch, then block, with a rollback that runs by itself after four minutes if I lock myself out. 27 sensitive services now answer only to approved devices.'] },
      { t: 'facts', h: 'In numbers', rows: [['~70', 'services on one host'], ['68', 'containers audited'], ['49', 'images pinned to an exact version'], ['1', 'public endpoint']] },
      { t: 'text', h: 'Staying up', p: ['The photo at the top is from a bad night: the server printing a kernel trace. Power cuts, IPv6 routing, upstream rate limits and certificate chains were my operations course. A watchdog now restores the platform after a power cut. Backups run every night and are encrypted, and alerts cover failed logins, new devices and port scans.'] },
    ],
  },
  {
    slug: 'peanut', name: 'Peanut', year: '2026', cat: 'AI control plane', type: 'AI, Backend', size: 'half',
    head: ['The model proposes.', 'Ordinary code', 'decides.'],
    line: 'A self-hosted control plane for AI agents, where the model is never the security boundary.',
    role: 'Design and code', stack: 'Python, MCP, Docker, OpenAI-compatible APIs', repo: GH + 'Peanut',
    cover: { dia: 'peanut' },
    blocks: [
      { t: 'text', h: 'The idea', p: ['Many agents ask the model whether an action is allowed. Peanut does not. The model may suggest an action, and fixed, auditable rules decide what happens to it.'] },
      { t: 'dia', d: 'peanut', cap: 'Every request takes the same road.' },
      { t: 'text', h: 'Permission', p: ['The policy denies by default and sorts every action into five risk levels, R0 to R4. An approval counts for one exact action and then expires. Afterwards the result is checked without asking the model.'] },
      { t: 'term', d: 'peanut', cap: 'One of the test modules. The names say what it has to prove.' },
      { t: 'facts', h: 'In numbers', rows: [['17', 'scoped tool providers'], ['400+', 'models behind one gateway'], ['299', 'automated tests'], ['~20k', 'lines of Python']] },
    ],
  },
  {
    slug: 'adi-yt', name: 'adi@yt', year: '2026', cat: 'Video and music apps', type: 'Web, Android, TV', size: 'half',
    head: ['Video and music,', 'one app on', 'every screen'],
    line: 'YouTube and YouTube Music in one app for browser, Android and TV, on my own server, with one history everywhere.',
    role: 'Design and code', stack: 'JavaScript, Kotlin, Jetpack Compose, Python, Invidious, Navidrome', repo: GH + 'adi-yt',
    cover: { img: '/img/y-music.webp', alt: 'A playlist in the music mode of adi@yt' },
    blocks: [
      { t: 'text', h: 'What it does', p: ['Start a video on the phone and finish it on the TV. History, likes and playlists belong to one account on my server, and every write is checked against that user’s own token.', 'Music mode adds lyrics, radio, crossfades and playlist import. The pictures show sample data.'] },
      { t: 'img', src: '/img/y-video.webp', alt: 'The video home page with continue watching and recommendations', cap: 'Video mode.' },
      { t: 'dia', d: 'adiyt', cap: 'Three apps, one server.' },
      { t: 'text', h: 'Who uses it', p: ['My family, my friends and I use it every day. Updates are built on the server and offered to the apps from there.'] },
    ],
  },
  {
    slug: 'connect', name: 'JellsTrip Connect', year: '2026', cat: 'Device ecosystem', type: 'Android, macOS', size: 'half',
    head: ['An Android phone', 'and a Mac that', 'know each other'],
    line: 'Notifications, calls, clipboard, AirPods and files move between my devices through a hub on my server.',
    role: 'Design and code', stack: 'Kotlin, Swift, SwiftUI, Python, BLE', repo: GH + 'jellstrip-apps',
    cover: { img: '/img/palette-home.webp', alt: 'The a@ launcher on macOS', contain: true },
    blocks: [
      { t: 'text', h: 'What it does', p: ['Reply to a phone notification on the Mac, answer a call from the keyboard, copy on one device and paste on the other. The hub is a small Python service, and the apps are native.'] },
      { t: 'img', src: '/img/palette-convert.webp', alt: 'The launcher converting 5 km to miles', src2: '/img/panel-sound.webp', alt2: 'The sound panel with AirPods selected', kind: 'pair' },
      { t: 'text', h: 'The launcher', p: ['a@ is my macOS shell: one search field for apps, conversions, time zones, my server and its music and videos.'] },
    ],
  },
  {
    slug: 'civicedge', name: 'CivicEdge', year: '2026', cat: 'Smart-city edge node', type: 'IoT, Research', size: 'full',
    head: ['City data that stays', 'in the', 'neighbourhood'],
    line: 'A local-first edge node for smart-city sensors. Only what a written policy permits leaves, and every release is signed.',
    role: 'Design, code and the IEEE-format paper', stack: 'Python, MQTT over TLS, Docker, Ed25519', repo: GH + 'CivicEdge',
    cover: { img: '/img/c-portal.webp', alt: 'The CivicEdge portal with alerts, air quality and the disclosure ledger' },
    blocks: [
      { t: 'text', h: 'How it works', p: ['Each device has its own identity and speaks MQTT over TLS. The edge core stores and checks the data and has no way out. One gateway applies a policy file and releases only approved summaries.', 'Residents can check the signed ledger to see what left.'] },
      { t: 'img', src: '/img/fig_arch.webp', alt: 'Architecture: sensors, broker, edge core, disclosure gateway', kind: 'window', cap: 'The node, as drawn in the paper.' },
      { t: 'text', h: 'When the internet is gone', p: ['I cut the connection for 90 seconds and measured the alerts. With a cloud design they arrived up to about 90 seconds late. On the node they still took around a millisecond.'] },
      { t: 'img', src: '/img/fig_outage.webp', alt: 'Alert delay during a 90 second outage: the cloud baseline waits, CivicEdge does not', kind: 'window', cap: 'From the paper. The grey area is the outage.' },
      { t: 'text', h: 'What leaves the node', p: ['Raw readings stay. The city receives summaries and incidents, and no reading that identifies a household.'] },
      { t: 'img', src: '/img/fig_egress.webp', alt: 'Figure from the paper about data leaving the node', kind: 'window', cap: 'From the paper. 111 emulated sensors.' },
    ],
  },
  {
    slug: 'motorguard', name: 'MotorGuard', year: '2026', cat: 'STM32 protection engine', type: 'Internship', size: 'half', bench: true,
    head: ['Cut the power first,', 'ask questions', 'later'],
    line: 'A protection and control engine that keeps an electrical load inside its safe rating and cuts power at once on a fault.',
    role: 'Internship project at Aenexz Tech', stack: 'C, STM32F103C8, CMSIS, Wokwi', repo: GH + 'motorguard', cover: { term: 'motorguard' },
    blocks: [
      { t: 'text', h: 'Three layers', p: ['One layer controls the load, one limits it before it gets too hot, and one watches for faults on every tick. A restart needs a person’s approval, and the fault state survives a power loss.', 'The output above is the protection code running on a computer: first a blocked motor, then a lasting overload.'] },
      { t: 'dia', d: 'motorguard' },
      { t: 'term', d: 'motorguard', cap: 'The protection code running on a computer: a blocked motor, then a lasting overload.' },
      { t: 'facts', h: 'In numbers', rows: [['5 ms', 'control tick'], ['7.2 KB', 'flash'], ['2.2 KB', 'RAM']], note: 'Validated on a simulated STM32F103C8 in Wokwi.' },
    ],
  },
  {
    slug: 'phantom', name: 'PHANTOM', year: '2026', cat: 'Wearable IR sensing', type: 'Hardware', size: 'half', bench: true,
    head: ['Glasses that notice', 'infrared', 'cameras'],
    line: 'A wearable on a pair of glasses that detects unauthorised infrared imaging devices and answers with light.',
    role: 'Design. Two provisional patents and one design registration: filing in progress', stack: 'ATmega328P, LM358, ULN2003A, PCF8574', repo: GH + 'PHANTOM', cover: { chart: true },
    blocks: [
      { t: 'text', h: 'How it works', p: ['Six photodiodes look for infrared light and one measures the surroundings. The controller compares them, so daylight alone does not count. After three matching samples it answers with infrared and visible light.'] },
      { t: 'dia', d: 'phantom' },
      { t: 'text', h: 'Catching a very short flash', p: ['The infrared pulse lasts only 10 microseconds, too short for the controller to notice reliably. A capacitor stretches it to milliseconds. A second, slow channel follows the surroundings for comparison. The curve above is a simulation with the values from my LTspice draft.'] },
      { t: 'chart', cap: 'Simulated with the values from my LTspice draft of the front end.' },
    ],
  },
  {
    slug: 'aura', name: 'AURA', year: '2026', cat: 'Audio appliance', type: 'Hardware', size: 'half', bench: true,
    head: ['Three audio', 'sources, one pair', 'of speakers'],
    line: 'An always-on appliance that joins Wi-Fi, Bluetooth and optical audio in one amplifier chain.',
    role: 'Design', stack: 'Arduino UNO R4, ESP8266, PCM5102A, TPA3116D2, CamillaDSP', repo: GH + 'AURA', cover: { dia: 'aura' },
    blocks: [
      { t: 'text', h: 'How it works', p: ['Two controllers share the work: one decides, one streams. If one crashes, the other keeps going. Music passes through sound processing on the server. Games take a direct hardware path instead, designed for a delay under 5 ms.'] },
      { t: 'dia', d: 'aura' },
    ],
  },
  {
    slug: 'smartglove', name: 'SmartGlove', year: '2026', cat: 'Gesture mouse', type: 'Hardware', size: 'half', bench: true,
    head: ['Move your hand,', 'move the', 'cursor'],
    line: 'Hand movement and finger bends become cursor, click and scroll over Bluetooth. No software to install.',
    role: 'Course project in a team of three', stack: 'ESP32, MPU6050, flex sensors, BLE HID', repo: GH + 'SmartGlove', cover: { term: 'smartglove' },
    blocks: [
      { t: 'text', h: 'How it works', p: ['A motion sensor moves the cursor. Bending the index finger clicks, the middle finger right-clicks, and both together scroll. Everything runs on the glove, so the computer sees a normal Bluetooth mouse. The parts cost about ₹900. The code above is the heart of the firmware.'] },
      { t: 'dia', d: 'smartglove' },
      { t: 'term', d: 'smartglove', cap: 'The main loop of the firmware.' },
    ],
  },
]
export const works = projects.filter(p => !p.bench)
export const bySlug = (s: string) => projects.find(p => p.slug === s)!

export const small = [
  { name: 'device-hardening', year: '2026', line: 'Locking down an Android phone without root, and a Mac.', href: GH + 'device-hardening' },
  { name: 'Octorr', year: '2026', line: 'My fork of Octo. Any Subsonic app can play songs through my own Invidious.', href: GH + 'octorr' },
]

export const about = {
  blocks: [
    { p: ['I study Computer Science (IoT) at VIT Vellore and graduate in 2027. I build systems that run around the clock and are safe by design: an operating system for a private LLM, my own cloud of about 70 services, and an AI control plane that will not act without permission.'], tl: 'Private AI, security and infrastructure.' },
    { p: ['JellsTrip, my home cloud, taught me operations the hard way: power cuts, IPv6 routing, upstream rate limits, certificate chains, and a family that notices when the films stop.'], tl: 'I run what I build.' },
    { p: ['I trust a protection only after I have attacked it myself. So I write the attack together with the defence, run it against a weakened version too, and publish what still gets through.'], tl: 'A test that can never fail proves nothing.' },
  ],
  exp: [
    ['Aug – Sep 2026', 'Embedded Systems Intern', 'Aenexz Tech Private Limited. Built MotorGuard, an STM32 motor-protection controller in 7.2 KB of flash.'],
    ['2023 – 2027', 'B.Tech Computer Science (IoT)', 'VIT Vellore. CGPA 7.91.'],
    ['2026', 'Two patents, one design', 'Provisional patents and a design registration for PHANTOM. Filing in progress.'],
  ],
  skills: [
    ['Applied AI', 'On-premise LLM and SLM inference, llama.cpp, quantised models, agents and tool use (MCP), model routing, adversarial testing'],
    ['Security', 'Secure Boot, TPM 2.0, dm-verity, LUKS2, eBPF LSM, Landlock, seccomp, threat modelling, zero-trust access'],
    ['Systems', 'Linux, Docker, Proxmox, systemd, QEMU, REST APIs, Git, Grafana, Tailscale'],
    ['Languages', 'Python, Go, C, C++, Bash, JavaScript, Kotlin, Swift'],
    ['Embedded', 'STM32, ESP32, ATmega328P, MQTT, BLE, I²C'],
  ],
}
