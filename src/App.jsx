import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Code2, Database, BrainCircuit, Workflow, ExternalLink } from 'lucide-react'
import BootScreen from './components/BootScreen'
import Header from './components/Header'
import ProjectCard from './components/ProjectCard'
import CertificateGallery from './components/CertificateGallery'
import { projects, certificates, skillGroups } from './data'

const reveal = { hidden:{opacity:0,y:22}, visible:{opacity:1,y:0,transition:{duration:.55,ease:'easeOut'}} }
function SectionLabel({number, children, note}) {
  return <div className="section-label"><span>{number} / {children}</span><small>{note}</small></div>
}
function App() {
  const [booted, setBooted] = useState(false)
  const finishBoot = useCallback(() => setBooted(true), [])
  return <div className="app-shell">
    <AnimatePresence>{!booted && <BootScreen onComplete={finishBoot}/>}</AnimatePresence>
    {booted && <motion.div className="portfolio" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.55}}>
      <Header/>
      <main id="top">
        <section className="hero content-width">
          <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal}>
            <div className="eyebrow"><i/> SOFTWARE DEVELOPER <span>·</span> CHENNAI, INDIA</div>
            <h1>Building useful<br/>software, <em>thoughtfully.</em></h1>
            <p className="hero-lede">I'm Harsenth — a Computer Science graduate focused on Python development, backend systems, data analytics and AI-powered applications. I enjoy turning real-world problems into practical digital solutions.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore selected work <ArrowUpRight size={16}/></a>
              <a className="button button-quiet" href="#contact">Let's connect</a>
                  <a
                    className="button button-primary"
                    href="assets\Resume.pdf"
                    download="Resume.pdf"
                  >
                    Download Resume
                    <ArrowUpRight size={16} />
                  </a>
            </div>
            <div className="hero-meta"><span><MapPin size={13}/> Chennai, India</span><span><i/> Open to opportunities</span></div>
          </motion.div>
          <motion.div className="hero-visual" initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{delay:.15,duration:.7}}>
            <div className="visual-grid"/>
            <div className="portrait-frame"><img src="/assets/harsenth-profile.png" alt="Portrait of Harsenth Senthil"/></div>
            <div className="visual-index">PROFILE / 001</div>
            <div className="visual-note"><span>FOCUS</span><b>Engineering<br/>with intent.</b></div>
            <div className="visual-bottom">PYTHON · DATA · APPLIED AI</div>
          </motion.div>
          <a className="scroll-cue" href="#experience">SCROLL TO EXPLORE <ArrowDown size={14}/></a>
        </section>

        <section className="section content-width" id="experience">
          <SectionLabel number="01" note="THE JOURNEY SO FAR">EXPERIENCE & EDUCATION</SectionLabel>
          <div className="section-intro split-intro"><h2>Learning by<br/><em>building and doing.</em></h2><p>My foundation combines computer science, hands-on analytics experience and a habit of learning through projects.</p></div>
          <div className="journey-grid">
              <article className="journey-item">
                <div className="journey-date">NOV 2026</div>
                <div>
                  <span className="micro-label">
                    FOBES SKILL ITECH PVT LTD
                  </span>
                  <h3>Python Developer Intern</h3>
                  <p>
                    Successfully completed a one-month remote internship
                    focused on Python development, demonstrating technical
                    skills, discipline and professionalism.
                  </p>
                  <span className="micro-label">
                    REMOTE · 1 MONTH
                  </span>
                </div>
              </article>

              <article className="journey-item">
                <div className="journey-date">INTERNSHIP</div>
                <div>
                  <span className="micro-label">
                    GRADWIN TECHNOLOGIES
                  </span>
                  <h3>Data Analytics Intern</h3>
                  <p>
                    Worked on data analytics and explored how raw data
                    can be transformed into useful insights and reporting.
                  </p>
                </div>
              </article>

              <article className="journey-item">
                <div className="journey-date">2021 — 2025</div>
                <div>
                  <span className="micro-label">
                    DR. M.G.R. EDUCATIONAL AND RESEARCH INSTITUTE
                  </span>
                  <h3>B.Tech — Computer Science</h3>
                  <p>
                    Specialisation in Data Science and Artificial Intelligence
                    · Chennai, India.
                  </p>
                </div>
              </article>

            </div>
          <div className="fact-strip"><div><small>HACKATHON</small><b>IBM Data Analytics Hackathon</b><span>2023</span></div><div><small>DEGREE</small><b>B.Tech Computer Science</b><span>Data Science & AI</span></div><div><small>WORKING STYLE</small><b>Learn · Build · Improve</b><span>Practical, iterative problem solving</span></div></div>
        </section>

        <section className="section content-width" id="work">
          <SectionLabel number="02" note="PROJECTS & EXPERIMENTS">SELECTED WORK</SectionLabel>
          <div className="section-intro"><h2>Selected work.<br/><em>Built to solve.</em></h2><p>A range of projects across backend engineering, machine learning, computer vision, data and recommendation systems.</p></div>
          <div className="project-grid">{projects.map(project => <ProjectCard key={project.number} project={project}/>)}</div>
          <div className="section-outro">More experiments and code <a href="https://github.com/harsenth12" target="_blank" rel="noreferrer">on GitHub <ArrowUpRight size={14}/></a></div>
        </section>

        <section className="section content-width" id="skills">
          <SectionLabel number="03" note="MY TOOLKIT">SKILLS & TECHNOLOGIES</SectionLabel>
          <div className="section-intro"><h2>A practical<br/><em>engineering toolkit.</em></h2><p>Technologies I have used across projects, prototypes and learning work. I keep expanding the toolkit as the problems get more interesting.</p></div>
          <div className="skills-layout">
            <div className="skills-statement"><Code2 size={24}/><h3>From data to<br/>production-minded<br/><em>applications.</em></h3><p>Comfortable moving between analysis, application logic, APIs and the tools that connect them.</p></div>
            <div className="skills-list">{skillGroups.map((group,i) => <div className="skill-group" key={group.label}><span>{String(i+1).padStart(2,'0')} — {group.label}</span><div>{group.items.map(item => <b key={item}>{item}</b>)}</div></div>)}</div>
          </div>
        </section>

        <section className="section content-width" id="approach">
          <SectionLabel number="04" note="PROBLEM → PRODUCT">WHAT I ENJOY BUILDING</SectionLabel>
          <div className="section-intro"><h2>Curiosity with<br/><em>practical outcomes.</em></h2><p>I like working across the journey — understanding a problem, exploring the data, building the solution and making it useful.</p></div>
          <div className="focus-grid">
            <article><BrainCircuit/><small>01 / INTELLIGENCE</small><h3>Applied AI</h3><p>Machine learning, computer vision, NLP and recommendation systems.</p></article>
            <article><Database/><small>02 / FOUNDATIONS</small><h3>Backend systems</h3><p>REST APIs, authentication, database design and business workflows.</p></article>
            <article><Code2/><small>03 / DECISION SUPPORT</small><h3>Data products</h3><p>Data cleaning, exploratory analysis, dashboards and actionable insights.</p></article>
            <article><Workflow/><small>04 / PRODUCTIVITY</small><h3>Automation</h3><p>AI workflows, alerts, integrations and tools that reduce repetitive work.</p></article>
          </div>
        </section>

        <section className="section content-width" id="certificates">
          <SectionLabel number="05" note="ALWAYS IN PROGRESS">CERTIFICATIONS & LEARNING</SectionLabel>
          <div className="section-intro"><h2>Proof of curiosity.<br/><em>Milestones in learning.</em></h2><p>Workshops, courses and project completions from my learning journey. Select any certificate to inspect it.</p></div>
          <CertificateGallery certificates={certificates}/>
        </section>

        <section className="contact-section content-width" id="contact">
          <SectionLabel number="06" note="LET'S CONNECT">CONTACT</SectionLabel>
          <div className="contact-layout"><div><div className="eyebrow"><i/> OPEN TO OPPORTUNITIES & COLLABORATIONS</div><h2>Let's build<br/><em>something useful.</em></h2><p>Interested in software development, backend engineering, data and AI opportunities. If you have a thoughtful problem to solve, I'd be glad to connect.</p></div>
            <div className="contact-links">
              <a href="mailto:harsenths567@gmail.com"><span><Mail/> EMAIL</span><b>harsenths567@gmail.com</b><ArrowUpRight/></a>
              <a href="https://github.com/harsenth12" target="_blank" rel="noreferrer"><span><Github/> GITHUB</span><b>github.com/harsenth12</b><ArrowUpRight/></a>
              <a href="https://www.linkedin.com/in/harsenth-senthil/" target="_blank" rel="noreferrer"><span><Linkedin/> LINKEDIN</span><b>linkedin.com/in/harsenth-senthil</b><ArrowUpRight/></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer content-width"><a className="wordmark" href="#top">HARSENTH<span>.</span>DEV</a><span>DESIGNED & BUILT WITH INTENT</span><span>© {new Date().getFullYear()} HARSENTH SENTHIL</span></footer>
    </motion.div>}
  </div>
}
export default App
