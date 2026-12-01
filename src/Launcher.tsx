import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { LucideIcon } from 'lucide-react'
import { ArrowDown, ArrowLeft, ArrowUp, BatteryFull, Calculator, Clipboard, Command, CornerDownLeft, FileText, Grid2X2, Link2, Search, Sparkles, Wifi } from 'lucide-react'
import { Light } from './Visuals'

const modes = [
  { id: 'clipboard', label: 'Clipboard history', icon: Clipboard, lead: 'Pick up where you left off.', description: 'Find a color, link, or piece of text you copied earlier.' },
  { id: 'commands', label: 'Command palette', icon: Command, lead: 'All your tools in reach.', description: 'Search for a command or use the arrow keys to navigate.' },
  { id: 'ai', label: 'Quick Assist', icon: Sparkles, lead: 'Get a head start.', description: 'Turn an idea into a draft without losing your place.' },
  { id: 'calculator', label: 'Calculator', icon: Calculator, lead: 'Do the math in place.', description: 'Try a calculation like 128 * 3 or 42 / 7.' },
  { id: 'windows', label: 'Window layouts', icon: Grid2X2, lead: 'Make room to work.', description: 'Choose a layout to preview how your windows fit together.' },
] as const

type Mode = typeof modes[number]['id']
const clipboard = [
  { value: '#FF6363', type: 'Color', from: 'Palette editor' },
  { value: '#83D8AE', type: 'Color', from: 'Palette editor' },
  { value: '#64B8FF', type: 'Color', from: 'Palette editor' },
  { value: '#FFC873', type: 'Color', from: 'Palette editor' },
  { value: 'https://example.com/field-notes', type: 'Link', from: 'Browser' },
  { value: 'Send the revised brief before Thursday.', type: 'Text', from: 'Notes' },
  { value: 'The best tools get out of the way.', type: 'Text', from: 'Notes' },
]
const layouts = ['Left half', 'Right half', 'Centered', 'Full width']
type Result = { label: string; metadata: string; icon: LucideIcon; item?: typeof clipboard[number]; target?: Mode }

function calculate(query: string) {
  const match = query.trim().match(/^(-?\d+(?:\.\d+)?)\s*([+*/-])\s*(-?\d+(?:\.\d+)?)$/)
  if (!match) return null
  const a = Number(match[1])
  const b = Number(match[3])
  const answer = { '+': a + b, '-': a - b, '*': a * b, '/': a / b }[match[2]]
  return Number.isFinite(answer) ? Number(answer?.toPrecision(12)).toString() : 'Result is undefined'
}

export default function Launcher() {
  const [mode, setMode] = useState<Mode>('clipboard')
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All types')
  const [index, setIndex] = useState(0)
  const [feedback, setFeedback] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const current = modes.find(item => item.id === mode)!
  const results: Result[] = mode === 'clipboard'
    ? clipboard.filter(item => type === 'All types' || item.type === type).map(item => ({ label: item.value, metadata: item.type, icon: item.type === 'Link' ? Link2 : FileText, item }))
    : mode === 'windows'
      ? layouts.map(label => ({ label, metadata: 'Layout', icon: Grid2X2, item: undefined }))
      : modes.filter(item => item.id !== 'commands').map(item => ({ label: item.label, metadata: 'Command', icon: item.icon, item: undefined, target: item.id }))
  const items = results.filter(item => item.label.toLowerCase().includes(query.toLowerCase().trim()))
  const active = items[index]
  const result = calculate(query)
  const showList = mode === 'commands' || mode === 'clipboard' || mode === 'windows'

  function changeMode(next: Mode, focus = true) {
    setMode(next)
    setQuery('')
    setIndex(0)
    setType('All types')
    setFeedback('')
    if (focus) input.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    function open(event: globalThis.KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k' || event.defaultPrevented) return
      event.preventDefault()
      changeMode('commands', false)
      input.current?.focus()
    }
    window.addEventListener('keydown', open)
    return () => window.removeEventListener('keydown', open)
  }, [])

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setFeedback('Copied to clipboard')
    } catch {
      setFeedback('Clipboard unavailable. Select the preview text to copy it.')
    }
  }

  function run(item = active) {
    if (mode === 'ai') {
      document.querySelector<HTMLInputElement>('#chat-input')?.focus()
    } else if (mode === 'calculator') {
      if (result && result !== 'Result is undefined') void copy(result)
    } else if (item?.item) {
      void copy(item.label)
    } else if (item?.target) {
      changeMode(item.target)
    } else if (item) {
      setFeedback(`${item.label} layout selected`)
    }
  }

  function onKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      if (mode === 'commands' && !query) input.current?.blur()
      else changeMode('commands')
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      run()
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!showList || !items.length) return
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      const next = (index + step + items.length) % items.length
      setIndex(next)
      const option = document.getElementById(`launcher-option-${next}`)
      const list = option?.parentElement
      if (option && list) {
        const bounds = list.getBoundingClientRect()
        const row = option.getBoundingClientRect()
        if (row.bottom > bounds.bottom) list.scrollTop += row.bottom - bounds.bottom
        if (row.top < bounds.top) list.scrollTop += row.top - bounds.top
      }
    }
  }

  return <div className="demo-wrap">
    <div className="desktop">
      <Light className="desktop-light" />
      <div className="desktop-bar" aria-hidden="true"><div><Command size={15} /><strong>Workspace</strong><span>File</span><span>Edit</span><span>View</span><span>Window</span></div><div><Wifi size={16} /><BatteryFull size={17} /><span>Mon 9:41 AM</span></div></div>
      <div className="launcher">
        <div className="launcher-search">
          <button type="button" className="key-button" aria-label="Show commands" onClick={() => changeMode('commands')}>{mode === 'commands' ? <Search size={15} /> : <ArrowLeft size={15} />}</button>
          <input ref={input} value={query} readOnly={mode === 'ai'} onChange={event => { setQuery(event.target.value); setIndex(0); setFeedback('') }} onKeyDown={onKey} aria-label={mode === 'clipboard' ? 'Filter clipboard entries' : current.label} role={showList ? 'combobox' : undefined} aria-autocomplete={showList ? 'list' : undefined} aria-expanded={showList ? true : undefined} aria-controls={showList ? 'launcher-results' : undefined} aria-activedescendant={showList && active ? `launcher-option-${index}` : undefined} placeholder={mode === 'calculator' ? 'Type a calculation…' : mode === 'clipboard' ? 'Filter clipboard entries…' : mode === 'ai' ? 'Open the assistant below' : 'Search commands…'} />
          {mode === 'clipboard' && <select aria-label="Clipboard entry type" value={type} onChange={event => { setType(event.target.value); setIndex(0) }}>{['All types', 'Color', 'Link', 'Text'].map(value => <option key={value}>{value}</option>)}</select>}
        </div>
        {showList ? <div className={`launcher-content ${mode === 'commands' ? 'launcher-full' : ''}`}>
          <div className="launcher-results" id="launcher-results" role="listbox" aria-label="Search results">
            {items.length ? items.map((item, i) => <div id={`launcher-option-${i}`} role="option" aria-selected={i === index} key={item.label} className={i === index ? 'result-active' : ''} onMouseDown={event => event.preventDefault()} onClick={() => { setIndex(i); setFeedback(''); if (mode === 'commands') run(item) }}>
              {item.item?.type === 'Color' ? <i style={{ background: item.label }} /> : <item.icon size={16} />}<span>{item.label}</span>{mode === 'commands' && <small>{item.metadata}</small>}
            </div>) : <p className="no-results">No matches found.</p>}
          </div>
          {mode !== 'commands' && <div className="launcher-preview">
            {mode === 'clipboard' && active?.item && <>
              <div className="clipboard-value">
                {active.item.type === 'Color' ? <i style={{ background: active.label }} /> : <active.icon size={36} />}
                <span>{active.label}</span>
              </div>
              <dl><div><dt>Application</dt><dd>{active.item.from}</dd></div><div><dt>Content type</dt><dd>{active.item.type}</dd></div><div><dt>Copied</dt><dd>Today</dd></div></dl>
            </>}
            {mode === 'windows' && active && <div className="layout-preview" data-layout={active.label}><i /></div>}
          </div>}
        </div> : <div className="launcher-answer">{mode === 'calculator' ? <><Calculator size={27} /><p>{result ?? 'Enter two numbers and an operator.'}</p></> : <><Sparkles size={27} /><p>Plan, draft, or summarize with Quick Assist.</p></>}</div>}
        <div className="launcher-footer">
          <span><current.icon size={15} />{current.label}</span>
          <span role="status">{feedback}</span>
          <button type="button" onClick={() => run()} disabled={(showList && !active) || (mode === 'calculator' && (!result || result === 'Result is undefined'))}>{mode === 'clipboard' ? 'Copy' : mode === 'windows' ? 'Apply' : 'Open'} <kbd><CornerDownLeft size={12} /></kbd></button>
        </div>
      </div>
      <div className="dock" aria-label="Demo tools">{modes.map(({ id, label, icon: Icon }) => <button key={id} type="button" title={label} aria-label={label} aria-pressed={id === mode} onClick={() => changeMode(id)}><Icon size={20} /></button>)}</div>
    </div>
    <p className="demo-caption"><strong>{current.lead}</strong> {current.description}</p>
    <p className="demo-shortcuts"><kbd>⌘ / Ctrl</kbd> <kbd>K</kbd> Open commands <span><kbd><ArrowUp size={11} /></kbd> <kbd><ArrowDown size={11} /></kbd> Navigate</span></p>
  </div>
}
