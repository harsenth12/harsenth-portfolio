import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'

export default function CertificateGallery({ certificates }) {
  const [selected, setSelected] = useState(null)
  return <>
    <div className="certificate-grid">
      {certificates.map(([file,title,issuer], i) => <motion.button className="certificate-card" key={file} onClick={() => setSelected({file,title,issuer})} whileHover={{y:-4}}>
        <div className="certificate-image"><img src={`/assets/${file}`} alt={title} loading="lazy"/><span><ZoomIn size={16}/></span></div>
        <small>CERTIFICATE / {String(i+1).padStart(2,'0')}</small><b>{title}</b><p>{issuer}</p>
      </motion.button>)}
    </div>
    <AnimatePresence>
      {selected && <motion.div className="lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setSelected(null)}>
        <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close certificate"><X/></button>
        <motion.div className="lightbox-inner" initial={{y:16,scale:.98}} animate={{y:0,scale:1}} onClick={e => e.stopPropagation()}>
          <img src={`/assets/${selected.file}`} alt={selected.title}/>
          <div><b>{selected.title}</b><p>{selected.issuer}</p></div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  </>
}
