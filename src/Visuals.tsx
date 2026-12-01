import { BatteryCharging, Check, Command, Layers3, Monitor, Save, Terminal, ToggleRight, Zap } from 'lucide-react'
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
    {keyRows.map((row, i) => <div className="key-row" key={row}>{row.split(' ').map((key, j) => <span className={`key ${key === 'Space' ? 'key-space' : ''} ${i === 5 && (j === 3 || j === 4) ? 'key-lit' : ''}`} key={j}>{key === 'Space' ? '' : key}</span>)}</div>)}
  </div>
}

const diagrams = { layers: Layers3, terminal: Monitor, controls: Check, toggles: ToggleRight, battery: BatteryCharging, disk: Save }

export function Diagram({ kind }: { kind: keyof typeof diagrams }) {
  const Icon = diagrams[kind]
  return <div className={`diagram diagram-${kind}`} aria-hidden="true">
    <div className="diagram-object">
      <div className="diagram-back" />
      <div className="diagram-front">
        {kind === 'layers' ? <div className="diagram-lines"><div><Command size={17} />Search commands</div><div><Terminal size={15} /> Open workspace</div><div><Zap size={15} /> Run action</div></div> : <Icon strokeWidth={1.1} />}
      </div>
    </div>
  </div>
}
