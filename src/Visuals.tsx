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
  const upper = 'M-65 672C113 650 139 314 388 230C654 141 767 340 961 305C1082 283 1144 228 1260 160C1191 277 1099 377 962 398C766 426 608 261 422 321C235 381 167 652-65 739Z'
  const lower = 'M-66 749C155 751 233 528 433 486C657 439 762 645 1007 542C1120 495 1178 397 1260 344C1196 490 1121 581 1007 631C757 740 610 539 448 570C253 606 189 780-66 802Z'
  return <svg className="hero-light" viewBox="0 0 1200 900" aria-hidden="true">
    <defs>
      <linearGradient id="hero-ribbon" x1="13%" y1="13%" x2="77%" y2="84%">
        <stop stopColor="#0e0a13" /><stop offset=".29" stopColor="#701523" /><stop offset=".49" stopColor="#d42838" />
        <stop offset=".65" stopColor="#fe553c" /><stop offset=".75" stopColor="#81202d" /><stop offset="1" stopColor="#160d18" />
      </linearGradient>
      <linearGradient id="hero-edge">
        <stop stopColor="#ff6363" stopOpacity="0" /><stop offset=".24" stopColor="#94323b" /><stop offset=".47" stopColor="#ff9171" />
        <stop offset=".68" stopColor="#fe553c" stopOpacity=".5" /><stop offset="1" stopColor="#fe553c" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="hero-vignette" cx="52%" cy="49%" r="52%">
        <stop offset=".16" stopColor="white" /><stop offset=".66" stopColor="white" stopOpacity=".87" /><stop offset="1" stopColor="white" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="hero-pocket">
        <stop stopColor="#07080a" stopOpacity=".86" /><stop offset="1" stopColor="#07080a" stopOpacity="0" />
      </radialGradient>
      <mask id="hero-edges"><rect width="1200" height="900" fill="url(#hero-vignette)" /></mask>
      <clipPath id="hero-facets"><path d={upper} /><path d={lower} /></clipPath>
      <filter id="hero-bloom" x="-25%" y="-40%" width="150%" height="180%"><feGaussianBlur stdDeviation="30" /></filter>
      <filter id="hero-grain" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" stitchTiles="stitch" /></filter>
    </defs>
    <g mask="url(#hero-edges)">
      <g className="hero-ribbons">
        <g fill="#e22535" opacity=".53" filter="url(#hero-bloom)"><path d={upper} /><path d={lower} /></g>
        <path d={upper} fill="url(#hero-ribbon)" opacity=".74" />
        <path d={lower} fill="url(#hero-ribbon)" opacity=".93" />
        <g fill="none" stroke="url(#hero-edge)">
          <path d={upper} strokeWidth="1.5" /><path d={lower} strokeWidth="2" />
          <path d="M5 659C185 592 235 245 504 249C678 252 804 385 974 357C1089 337 1165 256 1244 212M-12 756C220 745 271 520 475 523C661 525 778 681 988 588C1094 541 1142 474 1217 418" opacity=".65" />
          <path d="M76 420C212 367 257 191 468 174C668 158 810 302 974 260M200 745C338 659 341 609 478 608C629 607 772 792 1032 656" opacity=".34" />
        </g>
        <rect width="1200" height="900" clipPath="url(#hero-facets)" filter="url(#hero-grain)" opacity=".21" className="hero-grain" />
      </g>
      <ellipse cx="600" cy="428" rx="340" ry="176" fill="url(#hero-pocket)" />
    </g>
  </svg>
}

const keyRows = [
  'esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10',
  '§ 1 2 3 4 5 6 7 8 9 0',
  'tab Q W E R T Y U I O P',
  'caps A S D F G H J K L ;',
  'shift ~ Z X C V B N M , .',
  'fn control option command Space command option',
]

export function Keyboard({ closing = false }: { closing?: boolean }) {
  return <div className={`keyboard ${closing ? 'keyboard-closing' : 'keyboard-side'}`} aria-hidden="true">
    {keyRows.map((row, i) => <div className="key-row" key={row}>{row.split(' ').map((key, j) => <span className={`key ${key === 'Space' ? 'key-space' : ''} ${i === 5 && (j === 3 || j === 4) ? 'key-lit' : ''}`} key={j}>{key === 'command' || key === 'option' || key === 'control' ? <><small>{key === 'command' ? '⌘' : key === 'option' ? '⌥' : '⌃'}</small>{key}</> : key === 'Space' ? '' : key}</span>)}</div>)}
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
