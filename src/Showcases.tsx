import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, Braces, Check, ChevronLeft, ChevronRight, CircleDashed, Contrast, Command, FileText, Folder, Globe2, Languages, LayoutGrid, Link2, ListTodo, MessageSquare, Music2, Play, Search, Send, Sparkles, Terminal, TextCursorInput, Timer } from 'lucide-react'

const extensionGroups = {
  Productivity: [
    { name: 'Relay', icon: ListTodo, color: 'violet', art: 'orbit', description: 'Find project issues, update priorities, and get back to the work at hand.' },
    { name: 'Lexicon', icon: Languages, color: 'blue', art: 'type', description: 'Translate a line of text without leaving the document you’re working on.' },
    { name: 'Overtone', icon: Music2, color: 'green', art: 'music', description: 'Find an album, pick up a playlist, or pause whatever’s playing.' },
  ],
  Engineering: [
    { name: 'Branchline', icon: Braces, color: 'violet', art: 'orbit', description: 'Find pull requests and jump to the right branch by name.' },
    { name: 'Console', icon: Terminal, color: 'blue', art: 'type', description: 'Save shell commands you use every day and recall them on demand.' },
    { name: 'Endpoint', icon: Globe2, color: 'green', art: 'tile', description: 'Keep your most-used local and staging addresses one search away.' },
  ],
  Design: [
    { name: 'Swatchbook', icon: LayoutGrid, color: 'violet', art: 'orbit', description: 'Keep a small library of colors close to your design work.' },
    { name: 'Glyph', icon: TextCursorInput, color: 'blue', art: 'type', description: 'Preview type samples and copy the characters you need.' },
    { name: 'Framefinder', icon: Search, color: 'green', art: 'tile', description: 'Search design files by project name and open the one you need.' },
  ],
  Writing: [
    { name: 'Margin', icon: FileText, color: 'violet', art: 'orbit', description: 'Capture a rough thought and keep it for your next draft.' },
    { name: 'Wordmark', icon: TextCursorInput, color: 'blue', art: 'type', description: 'Look up useful alternatives for the word you’ve used one too many times.' },
    { name: 'Focus Block', icon: Timer, color: 'green', art: 'tile', description: 'Set aside a quiet stretch of time for a first draft.' },
  ],
}

type Category = keyof typeof extensionGroups
type Extension = typeof extensionGroups[Category][number]
const categories = Object.keys(extensionGroups) as Category[]

function ExtensionArt({ extension }: { extension: Extension }) {
  const Icon = extension.icon
  if (extension.art === 'orbit') return <div className="extension-art orbit-art" aria-hidden="true"><div className="orbit" /><div className="orbit-status"><CircleDashed /><span /><Contrast /><Check /></div></div>
  if (extension.art === 'type') return <div className="extension-art type-art" aria-hidden="true">{['A little more clarity', 'Un poco más de luz', 'Une idée à la fois', '少しずつ、前へ', 'Um passo de cada vez', 'Ein klarer Gedanke'].map(line => <span key={line}>{line}</span>)}</div>
  return <div className="extension-art record-art" aria-hidden="true"><div className="cover-art"><Icon size={52} /><span>{extension.name}</span></div>{extension.art === 'music' && <div className="record-controls"><ChevronLeft /><Play fill="currentColor" /><ChevronRight /></div>}</div>
}

export function Extensions() {
  const [category, setCategory] = useState<Category>('Productivity')
  const [selected, setSelected] = useState<Extension>()
  const categoryIndex = categories.indexOf(category)
  function pick(next: Category) {
    setCategory(next)
    setSelected(undefined)
  }
  return <section id="extensions" className="shell extensions section-space reveal">
    <div className="section-row">
      <div className="section-heading left"><h2>Make room for your favorite tools.</h2><p>Add the commands you reach for every day.</p></div>
      <div className="segmented" aria-label="Extension categories">{categories.map(item => <button key={item} type="button" onClick={() => pick(item)} aria-pressed={category === item}>{item}</button>)}</div>
    </div>
    <div className="extension-grid" key={category}>{extensionGroups[category].map(extension => <article className={`extension-card ext-${extension.color}`} key={extension.name}>
      <h3 className="extension-name"><button type="button" className="extension-title" aria-expanded={selected === extension} aria-controls="extension-detail" onClick={() => setSelected(selected === extension ? undefined : extension)}>
        <span className="extension-icon"><extension.icon size={23} /></span><span>{extension.name}</span><span className="extension-open"><ChevronRight size={17} /></span>
      </button></h3>
      <p>{extension.description}</p><ExtensionArt extension={extension} />
    </article>)}</div>
    <div className="section-row extension-controls">
      <div id="extension-detail">{selected ? <p role="status"><strong>{selected.name}</strong> · {selected.description} <a href="#demo">Try the launcher.</a></p> : <a className="inline-link" href="#developers">Build an extension <ArrowRight size={15} /></a>}</div>
      <div className="circle-controls"><button type="button" aria-label="Previous extension category" onClick={() => pick(categories[(categoryIndex + categories.length - 1) % categories.length])}><ChevronLeft size={17} /></button><button type="button" aria-label="Next extension category" onClick={() => pick(categories[(categoryIndex + 1) % categories.length])}><ChevronRight size={17} /></button></div>
    </div>
  </section>
}

const prompts = [
  { title: 'Plan a focus session', prompt: 'Help me plan a 45-minute focus session.', reply: 'Spend 5 minutes clearing your desk and writing down one outcome. Work on that outcome for 35 minutes. Use the final 5 minutes to note what changed and decide where to pick up next.' },
  { title: 'Draft a handoff', prompt: 'Draft a project handoff for a teammate.', reply: 'Start with the project goal and the current state. Link to the working files, list the decisions already made, and end with the next action and who owns it.' },
  { title: 'Summarize notes', prompt: 'Turn my meeting notes into next steps.', reply: 'Group the notes into decisions, open questions, and actions. Put an owner and a date beside each action, then flag any decision that needs another conversation.' },
]

export function Assistant() {
  const [messages, setMessages] = useState([prompts[0]])
  const [draft, setDraft] = useState('')
  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const prompt = draft.trim()
    if (!prompt) return
    const reply = prompts.find(example => example.prompt.toLowerCase() === prompt.toLowerCase() || example.title.toLowerCase() === prompt.toLowerCase())?.reply
      ?? 'This demo has three prepared responses. Choose a sample prompt from the sidebar to see an example.'
    setMessages(history => [...history, { title: 'Your prompt', prompt, reply }])
    setDraft('')
  }
  return <section id="assistant" className="section-space assistant reveal">
    <header className="section-heading section-large"><span className="eyebrow">Keystream Assist</span><h2>A little help in the flow.</h2><p>Plan the next step, shape a first draft,<br className="hidden sm:block" /> or pull a thread out of your notes.</p></header>
    <div className="bento-grid">
      <article className="bento chat-card">
        <div className="chat-window">
          <aside className="chat-sidebar"><div className="window-lights" aria-hidden="true"><i /><i /><i /></div><div className="chat-side-title"><Folder size={15} /> Example chats</div>
            {prompts.map(prompt => <button type="button" key={prompt.title} onClick={() => { setMessages([prompt]); setDraft('') }} aria-pressed={messages.at(-1)?.title === prompt.title}><MessageSquare size={13} />{prompt.title}</button>)}
          </aside>
          <div className="chat-main">
            <div className="chat-title"><span><Sparkles size={16} /> Assist</span><span className="mono">Local simulation</span></div>
            <div className="chat-thread" role="log" aria-label="Assistant conversation" ref={element => { if (element) element.scrollTop = element.scrollHeight }}>
              {messages.map(({ prompt, reply }, index) => <div className="chat-turn" key={index}><p className="chat-prompt">{prompt}</p><p className="chat-process"><Check size={14} /> Draft ready</p><p className="chat-reply">{reply}</p></div>)}
            </div>
            <form className="chat-form" onSubmit={send}><input id="chat-input" aria-label="Ask the simulated assistant" placeholder="Ask Assist…" value={draft} maxLength={400} onChange={event => setDraft(event.target.value)} /><button type="submit" disabled={!draft.trim()} aria-label="Send prompt"><Send size={17} /></button></form>
          </div>
        </div>
        <div className="bento-copy"><h3>Assist Chat</h3><p>Try a prepared prompt or enter your own in this interactive simulation.</p></div>
      </article>
      <article className="bento assistant-mini"><div className="mini-visual"><div className="mini-search"><Sparkles size={19} /> Hold time for deep work <kbd>↵</kbd></div><ul><li>Outline the project brief</li><li>Find the next action</li><li>Draft a follow-up</li><li>Clean up a list of notes</li></ul></div><div className="bento-copy"><h3>Quick Assist</h3><p>Start a short prompt from the launcher and keep your place.</p></div></article>
      <article className="bento assistant-mini"><div className="mini-visual"><div className="mini-prompt">Turn yesterday’s review into three priorities.</div><p className="mini-process"><Check size={15} /> Review notes organized</p><ol><li>Confirm the scope for the first release.</li><li>Share the revised layout with the team.</li><li>Schedule the next round of feedback.</li></ol></div><div className="bento-copy"><h3>Connected workflows</h3><p>See how notes, tasks, and an assistant could fit into one workflow.</p></div></article>
    </div>
    <a className="inline-link centered-link" href="#demo">Return to the launcher <ArrowRight size={15} /></a>
  </section>
}

const stories = [
  { name: 'Mara Chen', initials: 'MC', role: 'Product designer', tone: 'plum', feature: 'Clipboard history', detail: 'Keep colors and copy close while iterating.', extension: 'Swatchbook', usage: 'A quick way to reuse the current palette.', quote: 'I can try a new direction and still find the little pieces I liked from the first one.' },
  { name: 'Elias Reed', initials: 'ER', role: 'Independent developer', tone: 'blue', feature: 'Command palette', detail: 'Get to the right tool with a few keystrokes.', extension: 'Branchline', usage: 'Pull requests are easy to find when the next review comes in.', quote: 'The best part is staying in the same train of thought while moving between tools.' },
  { name: 'Sofia Malik', initials: 'SM', role: 'Editorial producer', tone: 'ochre', feature: 'Snippets', detail: 'Reuse the language that goes into every handoff.', extension: 'Margin', usage: 'Capture a line before it disappears into the next meeting.', quote: 'The little things I do over and over are the ones that make my day feel lighter.' },
]

export function Testimonials() {
  const [index, setIndex] = useState(1)
  const story = stories[index]
  function move(step: number) {
    setIndex(current => (current + step + stories.length) % stories.length)
  }
  return <section id="stories" className="shell section-space testimonials reveal" aria-roledescription="carousel" aria-label="Illustrative workflows">
    <header className="section-heading"><h2>What a lighter workday can feel like.</h2><p>Three fictional workflows to explore.</p></header>
    <div className="story-tabs">{stories.map((person, i) => <button type="button" key={person.name} aria-pressed={i === index} onClick={() => setIndex(i)}><span className={`avatar avatar-${person.tone}`}>{person.initials}</span><span><strong>{person.name}</strong><small>{person.role}</small></span></button>)}</div>
    <div className="story-detail" key={story.name} aria-live="polite">
      <dl><div><dt>Favorite tool</dt><dd><strong><Command size={13} />{story.feature}</strong><p>{story.detail}</p></dd></div><div><dt>Extension pick</dt><dd><strong><Sparkles size={13} />{story.extension}</strong><p>{story.usage}</p></dd></div></dl>
      <blockquote>{story.quote}</blockquote>
    </div>
    <div className="circle-controls story-controls"><button type="button" aria-label="Previous testimonial" onClick={() => move(-1)}><ChevronLeft size={17} /></button><span className="mono">{index + 1} / {stories.length}</span><button type="button" aria-label="Next testimonial" onClick={() => move(1)}><ChevronRight size={17} /></button></div>
  </section>
}

export function Automation() {
  const [expanded, setExpanded] = useState(false)
  const [link, setLink] = useState('')
  const quicklinks = [{ name: 'Design workbench', target: '#extensions' }, { name: 'Developer workbench', target: '#developers' }, { name: 'Workspace notes', target: '#tools' }]
  return <section id="automation" className="shell section-space reveal">
    <header className="section-heading"><h2>Give repetition a shortcut.</h2><p>Keep the phrases and places you use most within reach.</p></header>
    <div className="automation-grid">
      <article className="automation-card snippet-card"><div className="bento-copy"><h3><TextCursorInput size={22} /> Snippets</h3><p>Save a line you use often and expand it with a short keyword.</p></div><div className="snippet-art"><div className="snippet-window"><span className="muted">Project update</span><p aria-live="polite">{expanded ? 'Thanks for looking this over. I’ll share the revised draft on Thursday.' : '/followup'}</p><button className="primary-button" type="button" onClick={() => setExpanded(!expanded)}>{expanded ? 'Reset' : 'Expand snippet'}</button></div></div></article>
      <article className="automation-card"><div className="quicklink-window"><input aria-label="Filter quicklinks" value={link} placeholder="Find a quicklink…" onChange={event => setLink(event.target.value)} /><div>{quicklinks.filter(item => item.name.toLowerCase().includes(link.toLowerCase().trim())).map(item => <a key={item.name} href={item.target}><Link2 size={14} />{item.name}<ArrowUpRight size={13} /></a>)}{!quicklinks.some(item => item.name.toLowerCase().includes(link.toLowerCase().trim())) && <p>No matching links.</p>}</div></div><div className="bento-copy"><h3><Link2 size={22} /> Quicklinks</h3><p>Give frequently visited pages an easy name. Try finding one above.</p></div></article>
      <article className="automation-card"><div className="hotkey-visual" aria-hidden="true"><kbd>⌥<span>option</span></kbd><span>+</span><kbd>⌘<span>command</span></kbd><span>+</span><kbd>L</kbd></div><div className="bento-copy"><h3><Command size={22} /> Hotkeys and aliases</h3><p>Assign a keystroke or an easy-to-remember name to a favorite command.</p></div></article>
    </div>
  </section>
}

