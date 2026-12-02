import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [['Experience','#experience'],['Projects','#work'],['Skills','#skills'],['Approach','#approach'],['Certificates','#certificates'],['Contact','#contact']]
export default function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <a className="wordmark" href="#top">HARSENTH<span>.DEV</span></a>
    <nav className={open ? 'nav-links is-open' : 'nav-links'}>
      {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <a className="availability" href="mailto:harsenths567@gmail.com"><i/> Open to opportunities <ArrowUpRight size={13}/></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
  </header>
}
