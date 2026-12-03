import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Github, Linkedin, Mail, MoveUpRight, Volume2, VolumeX } from 'lucide-react'

const stops = [
  { id: 'about', number: '01', label: 'ABOUT', title: 'Curious by nature.', text: 'I’m Viraj — an engineering student who likes turning ambitious ideas into useful, thoughtful products. I learn by building, breaking, and trying again.', chips: ['Curiosity', 'Problem solving', 'Making things'] },
  { id: 'skills', number: '02', label: 'SKILLS', title: 'Tools in my backpack.', text: 'A growing toolkit for taking ideas from a sketch to a working product. I enjoy moving between the details and the bigger picture.', chips: ['React', 'JavaScript', 'Python', 'Three.js', 'UI / UX'] },
  { id: 'projects', number: '03', label: 'PROJECTS', title: 'Things I’ve made.', text: 'A few experiments and builds from my journey so far. Each one taught me something new about design, engineering, and what makes software feel good to use.', chips: ['Web apps', 'Experiments', 'In progress'] },
  { id: 'contact', number: '04', label: 'NEXT STOP', title: 'Let’s make something.', text: 'Have an interesting idea, a project, or just want to talk? I’d love to hear from you.', chips: ['Open to opportunities', 'Always learning'] },
]

function Avatar({ waving }) {
  return <div className={`avatar ${waving ? 'wave' : ''}`} aria-label="A friendly cartoon character waving">
    <div className="avatar-shadow" />
    <div className="avatar-hair"><i/><i/><i/><i/><i/></div>
    <div className="avatar-head"><div className="ear left"/><div className="ear right"/><div className="eye left"/><div className="eye right"/><div className="cheek left"/><div className="cheek right"/><div className="nose"/><div className="smile"/></div>
    <div className="neck"/><div className="body"><span className="hoodie-seam"/><span className="hoodie-pocket"/></div>
    <div className="arm arm-left"><div className="hand"/></div><div className="arm arm-right"><div className="hand"><i/><i/><i/><i/></div></div>
    <div className="leg leg-left"><div className="shoe"/></div><div className="leg leg-right"><div className="shoe"/></div>
  </div>
}

function IslandScene({ active, setActive, started, setStarted, muted, setMuted }) {
  const gameRef = useRef(null)
  const [position, setPosition] = useState(0)
  const [jump, setJump] = useState(false)
  const [wave, setWave] = useState(true)
  useEffect(() => { const t = setTimeout(() => setWave(false), 2500); return () => clearTimeout(t) }, [])
  useEffect(() => {
    const key = (e) => {
      if (['ArrowRight','ArrowDown','d','D',' '].includes(e.key)) { e.preventDefault(); setStarted(true); setJump(true); setPosition(p => Math.min(p + 1, stops.length)); setTimeout(() => setJump(false), 620) }
      if (['ArrowLeft','ArrowUp','a','A'].includes(e.key)) { e.preventDefault(); setStarted(true); setPosition(p => Math.max(p - 1, 0)) }
    }
    window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key)
  }, [setStarted])
  useEffect(() => { if (position > 0) setActive(stops[Math.min(position - 1, stops.length - 1)].id); else setActive('') }, [position, setActive])
  const move = (dir) => { setStarted(true); setJump(true); setPosition(p => Math.max(0, Math.min(p + dir, stops.length))); setTimeout(() => setJump(false), 620) }
  return <section className="scene" ref={gameRef}>
    <div className="scene-grid"/><div className="orb orb-one"/><div className="orb orb-two"/>
    <div className="scene-top"><div className="world-tag"><span className="live-dot"/> WORLD 01 <b>/</b> THE BEGINNING</div><button className="sound-btn" onClick={() => setMuted(!muted)} aria-label="Toggle sound">{muted ? <VolumeX size={16}/> : <Volume2 size={16}/>} <span>SOUND {muted ? 'OFF' : 'ON'}</span></button></div>
    <div className="scene-title"><span>AN INTERACTIVE PORTFOLIO</span><h1>Welcome to<br/><em>my little world.</em></h1></div>
    <div className="skyline"><div className="cloud c1"/><div className="cloud c2"/><div className="cloud c3"/><div className="island island-back"><span className="tree"/><span className="tree small"/></div><div className="island island-mid"><span className="tree"/><span className="crystal"/></div><div className="path path-a"/><div className="path path-b"/><div className="platform p0"><span className="platform-label">START HERE</span></div><div className="platform p1"><span className="platform-label">ABOUT</span></div><div className="platform p2"><span className="platform-label">SKILLS</span></div><div className="platform p3"><span className="platform-label">PROJECTS</span></div><div className="platform p4"><span className="platform-label">CONTACT</span></div></div>
    <div className={`player ${jump ? 'jumping' : ''}`} style={{'--step':position, left: `calc(50% - 38px + ${position === 1 ? -190 : position === 2 ? 160 : position === 3 ? -290 : position === 4 ? 300 : 0}px)`, bottom: position === 1 ? 'calc(35% + 9px)' : position === 2 ? 'calc(41% + 9px)' : position === 3 ? 'calc(48% + 9px)' : position === 4 ? 'calc(52% + 9px)' : 'calc(25% + 14px)'}}><Avatar waving={wave && !started}/><div className="speech">{started ? ['Let’s go!','A little about me.','My toolkit!','Things I’ve made.','Say hello!'][Math.min(position,4)] : "Hey, I'm Viraj!"}<span/></div></div>
    <div className="scene-bottom"><div className="progress-wrap"><div className="progress-label"><span>YOUR JOURNEY</span><span>{String(Math.min(position,4)).padStart(2,'0')} <b>/</b> 04</span></div><div className="progress-track"><i style={{width:`${position * 25}%`}}/></div><div className="progress-stops">{stops.map((s,i)=><button key={s.id} className={position >= i+1 ? 'done':''} onClick={()=>{setPosition(i+1);setStarted(true)}}>{s.label}</button>)}</div></div><div className="controls"><span>MOVE</span><button onClick={()=>move(-1)} aria-label="Previous platform">←</button><button onClick={()=>move(1)} aria-label="Next platform">→</button><span className="key-hint">OR USE WASD</span></div></div>
    {!started && <button className="start-button" onClick={()=>move(1)}><span className="start-icon">▶</span><span>START ADVENTURE<small>YOUR JOURNEY BEGINS HERE</small></span><ArrowRight size={19}/></button>}
    <div className="scroll-cue"><span>SCROLL TO EXPLORE</span><ChevronDown size={14}/></div>
  </section>
}

function StopCard({ stop, index, active, onSelect }) {
  return <article id={stop.id} className={`stop-card ${active ? 'selected':''}`} style={{'--i':index}} onMouseEnter={()=>onSelect(stop.id)}>
    <div className="card-head"><span className="card-number">{stop.number}</span><span className="card-label">{stop.label}</span><MoveUpRight size={17}/></div>
    <h2>{stop.title}</h2><p>{stop.text}</p><div className="chips">{stop.chips.map(x=><span key={x}>{x}</span>)}</div>
    {stop.id==='projects' && <div className="project-placeholder"><div className="project-cube">✳</div><div><b>More worlds loading...</b><span>New projects will appear here.</span></div><span className="loading-dots">•••</span></div>}
    {stop.id==='contact' && <a className="contact-link" href="mailto:hello@viraj.dev">GET IN TOUCH <ArrowUpRight size={15}/></a>}
  </article>
}

export default function App() {
  const [active, setActive] = useState('')
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(true)
  return <main><nav className="nav"><a className="brand" href="#top"><span className="brand-mark">V</span><span>VIRAJ<span className="brand-dot">.</span></span></a><div className="nav-links"><a href="#about">ABOUT</a><a href="#skills">SKILLS</a><a href="#projects">PROJECTS</a></div><a className="nav-contact" href="mailto:hello@viraj.dev">LET’S TALK <ArrowUpRight size={14}/></a></nav>
    <div id="top"><IslandScene active={active} setActive={setActive} started={started} setStarted={setStarted} muted={muted} setMuted={setMuted}/></div>
    <section className="journey"><div className="journey-intro"><div className="eyebrow"><span/> THE MAP</div><h2>Every world has<br/>a <em>story to tell.</em></h2><p>Jump between the islands to explore my journey. Pick a stop below or use the arrow keys to move through the world.</p><div className="intro-note"><ArrowDown size={15}/> FOUR STOPS ON THIS ADVENTURE</div></div><div className="cards">{stops.map((s,i)=><StopCard key={s.id} stop={s} index={i} active={active===s.id} onSelect={setActive}/>)}</div></section>
    <footer><div className="footer-left"><span className="brand-mark">V</span><span>MADE WITH CURIOSITY BY VIRAJ</span></div><span className="footer-center">A SMALL WORLD, STILL GROWING <b>✳</b></span><div className="footer-social"><a href="https://github.com/Virajpakale" aria-label="GitHub"><Github size={17}/></a><a href="https://linkedin.com" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="mailto:hello@viraj.dev" aria-label="Email"><Mail size={17}/></a></div></footer>
  </main>
}


