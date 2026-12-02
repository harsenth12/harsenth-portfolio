import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal } from 'lucide-react'

const lines = [
  'Kernel handshake .................. OK',
  'Loading developer profile: Harsenth Senthil',
  'Mounting modules: /experience /projects /stack',
  'Indexing selected work ............. OK',
  'Checking external connections ...... OK',
  '',
  'Welcome to HARSENTH.DEV',
  'Preparing the workspace...'
]

export default function BootScreen({ onComplete }) {
  const [visible, setVisible] = useState([])
  useEffect(() => {
    let index = 0
    const tick = () => {
      if (index >= lines.length) {
        const done = setTimeout(onComplete, 850)
        return () => clearTimeout(done)
      }
      setVisible(v => [...v, lines[index]])
      index += 1
      const timer = setTimeout(tick, index < 5 ? 360 : 280)
      return () => clearTimeout(timer)
    }
    const first = setTimeout(tick, 420)
    return () => clearTimeout(first)
  }, [onComplete])

  return <motion.div className="boot-screen" exit={{ opacity:0, scale:1.015, transition:{ duration:.55 } }}>
    <div className="terminal-window">
      <div className="terminal-bar">
        <div className="traffic"><i/><i/><i/></div>
        <span><Terminal size={13}/> harsenth@dev-machine: ~</span>
        <small>zsh · 80×24</small>
      </div>
      <div className="terminal-content">
        <div className="terminal-brand">HARSENTH<span>.DEV</span><small>PERSONAL DEVELOPER PORTFOLIO / v2.0</small></div>
        <div className="terminal-output" aria-live="polite">
          {visible.map((line, i) => <div className="terminal-line" key={i}>{i < 5 && <b>[ OK ] </b>}{line || ' '}</div>)}
          <span className="cursor"/>
        </div>
        <div className="boot-hint">AUTOMATIC INITIALIZATION <span>·</span> ENTERING PORTFOLIO</div>
      </div>
    </div>
    <div className="boot-footer"><span>INITIALIZING PERSONAL PORTFOLIO</span><span>CHENNAI, INDIA <i>●</i></span></div>
  </motion.div>
}
