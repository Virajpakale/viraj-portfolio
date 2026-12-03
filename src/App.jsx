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

function IslandScene({ active, setActive, started, setStarted, muted, setMuted, stopRefs }) {
  const gameRef = useRef(null)
  const [position, setPosition] = useState(0)
  const positions = ['0px', '-190px', '180px', '-170px', '150px']
  const previousPosition = useRef(0)
  const playerRef = useRef(null)
  const wheelLock = useRef(false)
  const touchStartY = useRef(0)
  const [jump, setJump] = useState(false)
  const [wave, setWave] = useState(true)
  useEffect(() => { const t = setTimeout(() => setWave(false), 2500); return () => clearTimeout(t) }, [])
  useEffect(() => {
    const scrollJump = (dir) => {
      if (wheelLock.current) return
      wheelLock.current = true
      setStarted(true)
      setJump(true)
      setPosition(p => Math.max(0, Math.min(p + dir, stops.length)))
      window.setTimeout(() => { wheelLock.current = false; setJump(false) }, 900)
    }
    const wheel = (e) => {
      if (Math.abs(e.deltaY) < 24) return
      e.preventDefault()
      scrollJump(e.deltaY > 0 ? 1 : -1)
    }
    const touchStart = (e) => { touchStartY.current = e.touches[0].clientY }
    const touchEnd = (e) => {
      const delta = touchStartY.current - e.changedTouches[0].clientY
      if (Math.abs(delta) > 45) scrollJump(delta > 0 ? 1 : -1)
    }
    const key = (e) => {
      if (['ArrowRight','ArrowDown','d','D',' '].includes(e.key)) { e.preventDefault(); setStarted(true); setJump(true); setPosition(p => Math.min(p + 1, stops.length)); setTimeout(() => setJump(false), 620) }
      if (['ArrowLeft','ArrowUp','a','A'].includes(e.key)) { e.preventDefault(); setStarted(true); setPosition(p => Math.max(p - 1, 0)) }
    }
    window.addEventListener('keydown', key)
    window.addEventListener('wheel', wheel, { passive: false })
    window.addEventListener('touchstart', touchStart, { passive: true })
    window.addEventListener('touchend', touchEnd, { passive: true })
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('wheel', wheel); window.removeEventListener('touchstart', touchStart); window.removeEventListener('touchend', touchEnd) }
  }, [setStarted])
  useEffect(() => {
    if (position > 0) {
      const stop = stops[Math.min(position - 1, stops.length - 1)]
      setActive(stop.id)
      if (position !== previousPosition.current) {
        playerRef.current?.classList.remove('landing')
        requestAnimationFrame(() => playerRef.current?.classList.add('landing'))
        stopRefs.current[position - 1]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    } else setActive('')
    previousPosition.current = position
  }, [position, setActive])
  const move = (dir) => { setStarted(true); setJump(true); setPosition(p => Math.max(0, Math.min(p + dir, stops.length))); setTimeout(() => setJump(false), 620) }
  return <section className="scene" ref={gameRef}>
    <div className="sky-backdrop" aria-hidden="true"><div className="sun-glow"/><div className="cloud cloud-a"/><div className="cloud cloud-b"/><div className="cloud cloud-c"/><div className="cloud cloud-d"/><div className="cloud cloud-e"/><div className="bird-flock">⌁　⌁　⌁</div><div className="sky-haze"/></div>
    <div className="scene-top"><div className="world-tag"><span className="live-dot"/> WORLD 01 <b>/</b> THE SKY JOURNEY</div><button className="sound-btn" onClick={() => setMuted(!muted)} aria-label="Toggle sound">{muted ? <VolumeX size={16}/> : <Volume2 size={16}/>} <span>SOUND {muted ? 'OFF' : 'ON'}</span></button></div>
    <div className="scene-title"><span>AN INTERACTIVE PORTFOLIO</span><h1>A little higher,<br/><em>a little further.</em></h1><p>Follow the clouds. There’s more below.</p></div>
    <div className="skyline"><div className="island island-back"><span className="tree"/><span className="tree small"/></div><div className="island island-mid"><span className="tree"/><span className="crystal"/></div><div className="path path-a"/><div className="path path-b"/><div className="platform p0"><span className="platform-label">START HERE</span></div><div className="platform p1"><span className="platform-label">ABOUT</span></div><div className="platform p2"><span className="platform-label">SKILLS</span></div><div className="platform p3"><span className="platform-label">PROJECTS</span></div><div className="platform p4"><span className="platform-label">CONTACT</span></div></div>
    <div ref={playerRef} className={`player ${jump ? 'jumping' : ''}`} style={{left: `calc(50% - 38px + ${positions[position]})`, top: `calc(${[70, 82, 94, 106, 118][position]}% - 155px)`}}><Avatar waving={wave && !started}/><div className="speech">{started ? ['Let’s go!','A little about me.','My toolkit!','Things I’ve made.','Say hello!'][Math.min(position,4)] : "Hey, I'm Viraj!"}<span/></div></div>
    <div className="scene-bottom"><div className="progress-wrap"><div className="progress-label"><span>YOUR JOURNEY</span><span>{String(Math.min(position,4)).padStart(2,'0')} <b>/</b> 04</span></div><div className="progress-track"><i style={{width:`${position * 25}%`}}/></div><div className="progress-stops">{stops.map((s,i)=><button key={s.id} className={position >= i+1 ? 'done':''} onClick={()=>{setPosition(i+1);setStarted(true)}}>{s.label}</button>)}</div></div><div className="controls"><span>JUMP</span><button onClick={()=>move(-1)} aria-label="Previous platform">↑</button><button onClick={()=>move(1)} aria-label="Next platform">↓</button><span className="key-hint">SCROLL OR USE ↓</span></div></div>
    {!started && <button className="start-button" onClick={()=>move(1)}><span className="start-icon">↓</span><span>START THE JOURNEY<small>THE SKY OPENS BELOW</small></span><ArrowRight size={19}/></button>}
    <div className="scroll-cue"><span>SCROLL DOWN TO EXPLORE</span><ChevronDown size={14}/></div>
  </section>
}

function StopCard({ stop, index, active, onSelect }) {
  return <article id={stop.id} ref={el => {}} className={`stop-card ${active ? 'selected':''}`} style={{'--i':index}} onMouseEnter={()=>onSelect(stop.id)}>
    <div className="card-head"><span className="card-number">{stop.number}</span><span className="card-label">{stop.label}</span><MoveUpRight size={17}/></div>
    <h2>{stop.title}</h2><p>{stop.text}</p><div className="chips">{stop.chips.map(x=><span key={x}>{x}</span>)}</div>
    {stop.id==='projects' && <div className="project-placeholder"><div className="project-cube">✳</div><div><b>More worlds loading...</b><span>New projects will appear here.</span></div><span className="loading-dots">•••</span></div>}
    {stop.id==='contact' && <a className="contact-link" href="mailto:hello@viraj.dev">GET IN TOUCH <ArrowUpRight size={15}/></a>}
  </article>
}

export default function App() {
  const stopRefs = useRef([])
  const [active, setActive] = useState('')
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(true)
  return <main><nav className="nav"><a className="brand" href="#top"><span className="brand-mark">V</span><span>VIRAJ<span className="brand-dot">.</span></span></a><div className="nav-links"><a href="#about">ABOUT</a><a href="#skills">SKILLS</a><a href="#projects">PROJECTS</a></div><a className="nav-contact" href="mailto:hello@viraj.dev">LET’S TALK <ArrowUpRight size={14}/></a></nav>
    <div id="top"><IslandScene active={active} setActive={setActive} started={started} setStarted={setStarted} muted={muted} setMuted={setMuted} stopRefs={stopRefs}/></div>
    <section className="journey"><div className="journey-intro"><div className="eyebrow"><span/> THE MAP</div><h2>Every world has<br/>a <em>story to tell.</em></h2><p>The path winds down through the clouds. Scroll naturally, or use the down arrow to jump to each new landing.</p><div className="intro-note"><ArrowDown size={15}/> FOUR STOPS ON THIS ADVENTURE</div></div><div className="cards">{stops.map((s,i)=><div className={`sky-stop-wrap sky-stop-${i+1}`} key={s.id} ref={el => { stopRefs.current[i] = el }}><div className="landing-platform"><span>{s.label}</span><i/></div><StopCard stop={s} index={i} active={active===s.id} onSelect={setActive}/></div>)}</div></section>
    <footer><div className="footer-left"><span className="brand-mark">V</span><span>MADE WITH CURIOSITY BY VIRAJ</span></div><span className="footer-center">A SMALL WORLD, STILL GROWING <b>✳</b></span><div className="footer-social"><a href="https://github.com/Virajpakale" aria-label="GitHub"><Github size={17}/></a><a href="https://linkedin.com" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="mailto:hello@viraj.dev" aria-label="Email"><Mail size={17}/></a></div></footer>
  </main>
}


