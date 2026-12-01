import { Clock3, Command, ShieldCheck, UserRound } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { CSSProperties } from 'react'

export function Light({ className = '' }: { className?: string }) {
  return <div className={`light ${className}`} aria-hidden="true">
    <div className="light-motion">
      {[
        [8, 63, 580, 2, .24], [17, 53, 740, 38, .44], [26, 42, 760, 94, .92],
        [32, 29, 780, 110, 1], [41, 18, 730, 86, .86], [51, 10, 620, 36, .56],
        [63, 6, 480, 12, .32], [75, 4, 310, 2, .24],
      ].map(([x, y, length, thickness, opacity]) => <i key={x} style={{ '--x': `${x}%`, '--y': `${y}%`, '--length': length / 10 + '%', '--thickness': thickness / 8 + '%', '--strength': opacity } as CSSProperties} />)}
    </div>
  </div>
}

export function HeroLight() {
  const facets = [
    { shape: 'M231 112L857 697 796 739 455 436Z', opacity: .9 },
    { shape: 'M315 166L895 629 1025 799 467 497Z', opacity: .62 },
    { shape: 'M403 143L1008 488 896 538 573 307Z', opacity: .48 },
    { shape: 'M231 434L596 639 740 810 468 705Z', opacity: .33 },
  ]
  return <svg className="hero-light" viewBox="0 0 1200 900" aria-hidden="true">
    <defs>
      <linearGradient id="hero-material" x1="30%" y1="8%" x2="65%" y2="94%">
        <stop stopColor="#0d0a11" /><stop offset=".23" stopColor="#62152a" />
        <stop offset=".48" stopColor="#d52933" /><stop offset=".6" stopColor="#fc493b" />
        <stop offset=".77" stopColor="#791926" /><stop offset="1" stopColor="#0b080d" />
      </linearGradient>
      <linearGradient id="hero-edge" x1="13%" y1="0%" x2="83%" y2="90%">
        <stop stopColor="#a42738" stopOpacity="0" /><stop offset=".4" stopColor="#fa633d" />
        <stop offset=".62" stopColor="#ff9a72" /><stop offset="1" stopColor="#e43135" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="hero-vignette" cx="52%" cy="47%" r="52%">
        <stop offset=".2" stopColor="white" /><stop offset=".75" stopColor="white" stopOpacity=".73" /><stop offset="1" stopColor="white" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="hero-pocket">
        <stop stopColor="#07080a" stopOpacity=".77" /><stop offset="1" stopColor="#07080a" stopOpacity="0" />
      </radialGradient>
      <mask id="hero-edges"><rect width="1200" height="900" fill="url(#hero-vignette)" /></mask>
      <clipPath id="hero-facets">{facets.map(({ shape }) => <path key={shape} d={shape} />)}</clipPath>
      <filter id="hero-bloom" x="-25%" y="-40%" width="150%" height="180%"><feGaussianBlur stdDeviation="23" /></filter>
      <filter id="hero-grain" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" stitchTiles="stitch" /></filter>
    </defs>
    <g mask="url(#hero-edges)">
      <g className="hero-facets">
        <g fill="#e52b35" opacity=".66" filter="url(#hero-bloom)">
          {facets.slice(0, 3).map(({ shape }) => <path key={shape} d={shape} />)}
        </g>
        <g fill="url(#hero-material)" stroke="url(#hero-edge)" strokeWidth="1.25">
          {facets.map(({ shape, opacity }) => <path key={shape} d={shape} opacity={opacity} />)}
        </g>
        <path d="M325 124L1004 540M368 227L1001 839M598 316L1010 437M227 476L590 796" fill="none" stroke="url(#hero-edge)" opacity=".42" />
        <rect width="1200" height="900" clipPath="url(#hero-facets)" filter="url(#hero-grain)" opacity=".24" className="hero-grain" />
      </g>
      <ellipse cx="600" cy="425" rx="340" ry="161" fill="url(#hero-pocket)" />
    </g>
  </svg>
}

function FeatureKey({ Icon, title, copy }: { Icon: LucideIcon; title: string; copy: string }) {
  return <div className="feature-key"><Icon size={21} aria-hidden="true" /><p><strong>{title}.</strong> {copy}</p></div>
}

export function FeatureKeyboard() {
  return <div className="feature-keyboard">
    <div className="feature-key-row feature-function" aria-hidden="true">{['esc', 'F1', 'F2', 'F3', 'F4'].map(key => <span className="feature-keycap" key={key}>{key}</span>)}</div>
    <div className="feature-key-row" aria-hidden="true">{['± §', '! 1', '@ 2', '# 3', '$ 4'].map(pair => <span className="feature-keycap" key={pair}>{pair.split(' ').map(key => <span key={key}>{key}</span>)}</span>)}</div>
    <div className="feature-key-row feature-key-upper">
      <span className="feature-keycap" aria-hidden="true">⇥</span>
      <FeatureKey Icon={Clock3} title="Fast" copy="Find it as you type." />
      <FeatureKey Icon={Command} title="Ergonomic" copy="Keep your hands on the keys." />
    </div>
    <div className="feature-key-row feature-key-lower">
      <FeatureKey Icon={UserRound} title="Personal" copy="Keep your tools close." />
      <FeatureKey Icon={ShieldCheck} title="Reliable" copy="The same shortcuts each time." />
      <span className="feature-keycap" aria-hidden="true">S</span><span className="feature-keycap" aria-hidden="true">D</span>
    </div>
    <div className="feature-key-row feature-key-bottom" aria-hidden="true">{['⇧', '~', 'Z', 'X', 'C'].map(key => <span className="feature-keycap" key={key}>{key}</span>)}</div>
    <div className="feature-key-row feature-key-bottom" aria-hidden="true">{['fn', '⌃', '⌥', '⌘', ''].map(key => <span className="feature-keycap" key={key}>{key}</span>)}</div>
  </div>
}

const keyRows = [
  'esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10',
  '§ 1 2 3 4 5 6 7 8 9 0',
  'tab Q W E R T Y U I O P',
  'caps A S D F G H J K L ;',
  'shift ~ Z X C V B N M , .',
  'fn control option command Space command option',
]

export function Keyboard() {
  return <div className="keyboard keyboard-closing" aria-hidden="true">
    {keyRows.map((row, i) => <div className="key-row" key={row}>{row.split(' ').map((key, j) => <span className={`key ${key === 'Space' ? 'key-space' : ''} ${i === 5 && (j === 3 || j === 4) ? 'key-lit' : ''}`} key={j}>{key === 'command' || key === 'option' || key === 'control' ? <><small>{key === 'command' ? '⌘' : key === 'option' ? '⌥' : '⌃'}</small>{key}</> : key === 'Space' ? '' : key}</span>)}</div>)}
  </div>
}

const resourceDetails = {
  violet: <g><path d="M37 78h134l-14 19H51z" /><path d="M57 84h17m6 0h44m7 0h20M62 90h23m8 0h37m7 0h8M56 26h96a8 8 0 0 1 8 8v29H48V34a8 8 0 0 1 8-8z" /></g>,
  blue: <g><rect x="35" y="24" width="56" height="76" rx="8" /><path d="M46 39h28m-28 11h20m-20 11h33m-33 11h16m-16 11h27M96 62h23m-6-5 6 5-6 5M121 35h46v52h-46z" /></g>,
  green: <g><circle cx="102" cy="58" r="44" strokeDasharray="2 5" /><path d="M102 22a36 36 0 1 1-36 36" strokeWidth="2" /><path d="M29 56h18m111 0h18m-74 50v8m0-112v8" /></g>,
  rose: <g><path d="M35 88l38-29 31 16 31-37 34 8" strokeDasharray="4 4" /><circle cx="35" cy="88" r="6" /><circle cx="73" cy="59" r="6" /><circle cx="135" cy="38" r="6" /><circle cx="169" cy="46" r="6" /><path d="M47 98h113M39 22h54" /></g>,
  ochre: <g><path d="M61 18h74l15 15v64H61zM135 18v15h15M71 48h16m-16 14h16m-16 14h16m27 6h22m-22 8h15M54 31v74h83" /><path d="M74 43l3 3 6-7m-9 23 3 3 6-7" /></g>,
}

export function ResourceArtwork({ tone, Icon }: { tone: keyof typeof resourceDetails; Icon: LucideIcon }) {
  return <div className={`resource-art resource-${tone}`} aria-hidden="true">
    <svg className="resource-detail" viewBox="0 0 208 120" fill="none" stroke="currentColor" strokeLinejoin="round">{resourceDetails[tone]}</svg>
    <span><Icon size={34} strokeWidth={1.5} /></span>
  </div>
}

const diagrams = {
  layers: <g>
    <path d="M37 99l83-64 176 64-82 65zM37 111l177 65 82-64M37 125l177 64 82-64" opacity=".58" />
    <path d="M37 75l83-63 176 65-82 64z" className="diagram-fill" />
    <path d="M106 36l151 55-16 13-151-56z" className="diagram-highlight" />
    <path d="M79 57l136 49M67 66l111 41M54 76l80 30" />
    <path d="M171 20h70l18 13m-13 104 20 24h36" strokeDasharray="3 4" opacity=".68" />
  </g>,
  terminal: <g>
    <path d="M49 49l46-22h137l26 22v107l-44 25H75l-26-25zm0 0h165l44 0m-44 0v132" className="diagram-fill" />
    <rect x="64" y="65" width="136" height="78" rx="8" /><path d="M87 87l15 12-15 12m26 0h22m-71 46h24m8 0h5m8 0h5" className="diagram-highlight" fill="none" />
    <path d="M225 77l21-10m-21 25 21-10m-21 25 21-10m-21 25 21-10" opacity=".45" />
  </g>,
  controls: <g>
    <path d="M52 68l51-35 42 21-49 37zm2 12 42 24 48-36M97 91v13M122 116l55-42 51 24-54 42zm1 14 51 24 53-41m-53 27v14" className="diagram-fill" />
    <path d="M154 112l15 7 28-21" fill="none" className="diagram-highlight" strokeWidth="4" />
    <path d="M69 125l34 18-31 22-33-18zm34 18v12l-31 23-33-18v-13" opacity=".63" />
  </g>,
  toggles: <g>
    <path d="M73 80c-28 25-8 43 23 53l81 27c27 8 52-5 67-22s-1-37-22-44l-86-27c-23-8-45-5-63 13z" className="diagram-fill" />
    <path d="M62 105v11c0 12 15 24 32 30l83 26c24 8 53-4 67-22l4-13" opacity=".65" />
    <ellipse cx="198" cy="127" rx="32" ry="17" transform="rotate(-16 198 127)" className="diagram-highlight" />
    <path d="M90 100l34 10m-18-18 25 8" />
  </g>,
  battery: <g>
    <path d="M53 62l56-30 149 53-54 39zM53 62v44l151 64 54-41V85M204 124v46" className="diagram-fill" />
    <path d="M70 69l149 57v22M85 62l150 57v19M103 51l147 55v20" opacity=".7" />
    <path d="M123 73l58 22-14 10-59-23z" className="diagram-highlight" />
    <path d="M54 121l150 64 56-39M60 138l145 62 48-34" opacity=".42" />
  </g>,
  disk: <g>
    <path d="M65 70l94-43 92 43-91 46zM65 70v64l95 49 91-50V70M160 116v67m-94-64 94 48 90-48" className="diagram-fill" />
    <path d="M102 55l93 44 20-10-93-43z" className="diagram-highlight" />
    <path d="M83 116l51 26m-51-17 32 16m62 9 20-11" />
  </g>,
}

export function Diagram({ kind }: { kind: keyof typeof diagrams }) {
  return <div className={`diagram diagram-${kind}`} aria-hidden="true">
    <svg viewBox="0 0 320 210" fill="none" stroke="currentColor" strokeLinejoin="round">{diagrams[kind]}</svg>
  </div>
}
