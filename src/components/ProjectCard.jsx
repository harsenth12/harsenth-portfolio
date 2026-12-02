import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ProjectCard({ project }) {
  return <motion.article className="project-card" whileHover={{ y:-5 }} transition={{ duration:.22 }}>
    <div className={`project-art ${project.visual || ''}`}>
      {project.image ? <img src={`/assets/${project.image}`} alt="" loading="lazy"/> : <div className="project-art-type">{project.mark}</div>}
      <span className="project-category">{project.number} / {project.category}</span>
      {project.sub && <small className="project-sub">{project.sub}</small>}
      <ArrowUpRight className="project-arrow" size={18}/>
    </div>
    <div className="project-details">
      <div className="project-title-row"><h3>{project.title}</h3><span>{project.number}</span></div>
      <p>{project.description}</p>
      <div className="tag-row">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
    </div>
  </motion.article>
}
