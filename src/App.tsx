import { useEffect, useState } from 'react'
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Braces, Code2, Command, Crosshair, FileText, Github, Keyboard as KeyboardIcon, Link2, Menu, MessageCircle, StickyNote, Terminal, Timer, UserRound, X, Zap } from 'lucide-react'
import Launcher from './Launcher'
import { Assistant, Automation, Extensions, Testimonials } from './Showcases'
import { Diagram, HeroLight, Keyboard, Light } from './Visuals'

const navLinks = [
  ['Launcher', '#demo'], ['Features', '#features'], ['Extensions', '#extensions'], ['Assist', '#assistant'],
  ['Workflows', '#automation'], ['Community', '#community'], ['Developers', '#developers'],
]

const tools = [
  { title: 'The next release', action: 'Take notes.', name: 'Workspace Notes', description: 'Capture a thought before your next idea takes over.', lead: 'Review the first round of feedback and set aside time for the onboarding updates.', tasks: ['Collect review notes', 'Update the first-run checklist', 'Share the new draft', 'Set up the next review'] },
  { title: 'Today’s focus', action: 'Plan your day.', name: 'Daily Planner', description: 'Give your next few hours a clear shape.', lead: 'Keep one outcome in mind and leave space between your meetings.', tasks: ['Write the project summary', 'Meet with the design team', 'Review the handoff', 'Choose tomorrow’s priority'] },
  { title: 'Files and links', action: 'Find a file.', name: 'File Finder', description: 'Find the thing you remember by the few words you recall.', lead: 'Saved searches bring the current project back into view.', tasks: ['Design brief', 'Release assets', 'Research notes', 'Accessibility checklist'] },
  { title: 'A quiet hour', action: 'Block distractions.', name: 'Focus Block', description: 'Make a little room for work that needs your full attention.', lead: 'Set a clear end time and keep your next step within reach.', tasks: ['Close extra tabs', 'Silence notifications', 'Start the timer', 'Review what changed'] },
]

const resources = [
  { title: 'Get to know the launcher', icon: Command, tone: 'violet', anchor: '#demo' },
  { title: 'Build your first extension', icon: Code2, tone: 'blue', anchor: '#developers' },
  { title: 'Make time for deep work', icon: Timer, tone: 'green', anchor: '#assistant' },
  { title: 'Put quicklinks to work', icon: Link2, tone: 'rose', anchor: '#automation' },
  { title: 'Collect thoughts in Notes', icon: StickyNote, tone: 'ochre', anchor: '#tools' },
]

const footer = [
  { name: 'Product', links: [['Launcher', '#demo'], ['Productivity', '#features'], ['Extensions', '#extensions'], ['Assist', '#assistant'], ['Download', '#download']] },
  { name: 'Core tools', links: [['Clipboard history', '#demo'], ['Calculator', '#demo'], ['Window layouts', '#demo'], ['Workspace Notes', '#tools'], ['Daily Planner', '#tools'], ['File Finder', '#tools'], ['Focus Block', '#tools']] },
  { name: 'Workflows', links: [['Snippets', '#automation'], ['Quicklinks', '#automation'], ['Hotkeys and aliases', '#automation'], ['Focus', '#assistant'], ['Workflow examples', '#stories']] },
  { name: 'Project', links: [['About Keystream', '#top'], ['Demo workflows', '#stories'], ['Design study', '#about'], ['Guide preview', '#download']] },
  { name: 'Community', links: [['Resource library', '#resources'], ['Workflow stories', '#stories'], ['Community overview', '#community']] },
  { name: 'Developers', links: [['Workbench', '#developers'], ['Extension guide', '/keystream-guide.md'], ['Starter example', '/keystream-guide.md']] },
]

function Download({ placement = 'page' }: { placement?: 'page' | 'nav' | 'feature' }) {
  if (placement !== 'page') return <a className="primary-button" href="#download"><ArrowDownToLine size={15} />{placement === 'feature' ? 'Get the guide' : 'Download'}</a>
  return <div className="download-group">
    <a className="primary-button" href="/keystream-guide.md" download><ArrowDownToLine size={15} /> Download the guide</a>
    <p>Free Markdown guide · No installation required</p>
    <div><a href="#demo">Try the launcher</a><span aria-hidden="true">|</span><a href="#developers">Extension workbench</a></div>
  </div>
}

function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    function scroll() { setScrolled(window.scrollY > 60) }
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    return () => window.removeEventListener('scroll', scroll)
  }, [])
  return <header className={`site-header ${scrolled ? 'header-scrolled' : ''}`} onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      document.getElementById('nav-toggle')?.focus()
    }
  }}>
    <nav className="nav-inner shell" aria-label="Main navigation">
      <a className="brand" href="#top" onClick={() => setOpen(false)}><img src="/mark.svg" width="25" height="25" alt="" />Keystream</a>
      <div className="nav-links" id="nav-links" data-open={open}>{navLinks.map(([label, target]) => <a key={target} href={target} onClick={() => setOpen(false)}>{label}</a>)}</div>
      <div className="nav-actions"><a className="nav-demo" href="#demo">Try demo</a><Download placement="nav" /><button id="nav-toggle" type="button" className="nav-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>{open ? <X size={21} /> : <Menu size={21} />}</button></div>
    </nav>
  </header>
}

function MoreTools() {
  const [index, setIndex] = useState(0)
  const tool = tools[index]
  return <section id="tools" className="shell more-tools reveal">
    <div className="more-copy">
      <h2>What else is in reach?</h2>
      <div className="tool-buttons" aria-label="More tools">{tools.map(({ action }, i) => <button key={action} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{action}</button>)} <span>Keep track of an idea. Switch contexts. Get back to what you were doing.</span></div>
      <div className="tool-desc"><strong><FileText size={14} />{tool.name}</strong><p>{tool.description}</p></div>
    </div>
    <div className="notes-art"><Light /><div className="notes-window" key={tool.name}><div className="notes-bar mono">{tool.name}</div><h3>{tool.title}</h3><p>{tool.lead}</p><hr /><h4>Checklist</h4>{tool.tasks.map((task, i) => <label key={task}><input type="checkbox" defaultChecked={i === 0} />{task}</label>)}</div></div>
  </section>
}

function Community() {
  return <section id="community" className="shell section-space community reveal">
    <Light className="community-light" />
    <header className="section-heading"><h2>Find a workflow worth borrowing.</h2><p>Browse examples, try a tool, or build something of your own.</p></header>
    <div className="community-grid">
      <article><h3><MessageCircle /> Workflow stories</h3><p>See how designers, developers, and writers might organize the small tasks in their day.</p><a className="inline-link" href="#stories">Explore the stories <ArrowRight size={15} /></a></article>
      <article><h3><Github /> The workbench</h3><p>Take a closer look at how commands are built, from search results to actions.</p><a className="inline-link" href="#developers">Visit the workbench <ArrowRight size={15} /></a></article>
    </div>
    <div id="resources" className="resource-grid">{resources.map(({ title, icon: Icon, tone, anchor }) => <a className="resource-card" key={title} href={anchor}><div className={`resource-art resource-${tone}`}><span><Icon size={34} strokeWidth={1.5} /></span></div><h3>{title}</h3></a>)}</div>
    <div className="community-end"><p>Want something to keep beside the demo?</p><a className="inline-link" href="/keystream-guide.md" download><ArrowDownToLine size={17} /> Download the field guide</a></div>
  </section>
}

function Developers() {
  return <section id="developers" className="developers section-space reveal">
    <div className="blueprint">
      <div className="blueprint-row blueprint-wide-right">
        <div className="blueprint-cell blueprint-intro"><span className="eyebrow">Developer workbench</span><h2>Build tools that fit.</h2><p>Start with a command, give it a searchable label, and connect it to an action.</p><a className="inline-link" href="/keystream-guide.md" download>Read the guide <ArrowUpRight size={15} /></a></div>
        <Diagram kind="layers" />
      </div>
      <div className="blueprint-row blueprint-wide-left"><Diagram kind="terminal" /><div className="blueprint-cell"><Terminal size={20} /><div><h3>Browser-first</h3><p>Prototype a command with TypeScript and try it directly in the browser.</p></div></div></div>
      <div className="blueprint-row"><Diagram kind="controls" /><div className="blueprint-cell"><Command size={20} /><div><h3>Keyboard-ready</h3><p>Give actions clear labels and keep the active result in reach of the arrow keys.</p></div></div><Diagram kind="toggles" /></div>
      <div className="blueprint-row blueprint-wide-right"><div className="blueprint-cell"><Braces size={20} /><div><h3>Typed from the start</h3><p>Define what goes into a command and what happens when someone runs it.</p></div></div><Diagram kind="battery" /></div>
      <div className="blueprint-row blueprint-wide-left"><Diagram kind="disk" /><div className="blueprint-cell"><FileText size={20} /><div><h3>Share the recipe</h3><p>Document the trigger and the expected result so someone else can try it out.</p></div></div></div>
      <div className="blueprint-end"><a className="inline-link" href="/keystream-guide.md" download>Get the starter example <ArrowUpRight size={15} /></a></div>
    </div>
  </section>
}

function Footer() {
  const [newsletter, setNewsletter] = useState(false)
  return <footer className="site-footer">
    <Light className="footer-light" />
    <div className="footer-content">
      <div className="footer-columns">{footer.map(column => <div key={column.name}><h2>{column.name}</h2><ul>{column.links.map(([label, target]) => <li key={label}><a href={target}>{label}</a></li>)}</ul></div>)}</div>
      <div className="footer-news">
        <div><h2>Try the newsletter form.</h2><p>Preview the signup interaction in this learning project.</p></div>
        <form onSubmit={event => { event.preventDefault(); event.currentTarget.reset(); setNewsletter(true) }}><label className="sr-only" htmlFor="newsletter-email">Email address</label><div><input id="newsletter-email" type="email" placeholder="you@example.com" required onChange={() => { if (newsletter) setNewsletter(false) }} /><button className="primary-button" type="submit">Preview signup</button></div><p role="status">{newsletter ? 'Signup preview complete. Your email was discarded.' : 'The form runs locally and discards your email.'}</p></form>
      </div>
      <div id="about" className="footer-bottom"><a className="brand" href="#top"><img src="/mark.svg" width="23" height="23" alt="" />Keystream</a><p>An independent frontend study, inspired by Raycast’s marketing homepage.</p></div>
    </div>
  </footer>
}

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        target.animate([{ opacity: '.72', transform: 'translateY(14px)' }, { opacity: '1', transform: 'translateY(0)' }], { duration: 620, easing: 'ease-out' })
        observer.unobserve(target)
      })
    }, { threshold: 0.06 })
    document.querySelectorAll('.reveal').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Nav />
    <main id="main">
      <section id="top" className="hero">
        <HeroLight />
        <div className="hero-copy"><h1>Work at the speed<br />of thought.</h1><p>Find what you need, run a command, and get back<br className="hidden sm:block" /> to work. One launcher keeps it all within reach.</p></div>
        <div className="hero-action"><Download /><a href="#demo" className="hero-pill"><Command size={14} /> Explore the interactive demo <ArrowRight size={14} /></a></div>
      </section>
      <section id="demo" className="shell section-space demo-section reveal">
        <header className="section-heading"><h2>Keep your hands on the keys.</h2><p>One place to find and run your everyday tools.</p></header>
        <Launcher />
      </section>
      <section id="features" className="shell section-space productivity reveal">
        <div className="productivity-copy"><div className="section-heading left"><h2>Keep the work in front of you.</h2><p>Find the next thing without losing track of this one.</p></div><Download placement="feature" /></div>
        <div className="productivity-art"><Keyboard /><div className="productivity-cards">{[{ Icon: Zap, title: 'Fast.', copy: 'Find it as you type.' }, { Icon: Command, title: 'Keyboard-first.', copy: 'Stay on the keys.' }, { Icon: UserRound, title: 'Personal.', copy: 'Keep your tools close.' }, { Icon: Crosshair, title: 'Focused.', copy: 'A place for each task.' }].map(({ Icon, title, copy }) => <div key={title}><Icon size={22} aria-hidden="true" /><p><strong>{title}</strong> {copy}</p></div>)}</div></div>
      </section>
      <Extensions />
      <Assistant />
      <Testimonials />
      <Automation />
      <MoreTools />
      <Community />
      <Developers />
      <section id="download" className="section-space closing reveal">
        <Keyboard closing />
        <div className="closing-content"><div className="section-heading"><h2>Make the next keystroke count.</h2><p>Keep the examples and shortcuts handy.</p></div><Download /><a href="#demo" className="closing-key"><KeyboardIcon size={15} /> Try it in your browser</a></div>
      </section>
    </main>
    <Footer />
  </>
}
