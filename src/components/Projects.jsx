import './Projects.css'

const projects = [
  {
    title: 'Portfolio Website',
    description: 'A personal portfolio built with React and deployed on GitHub Pages showcasing my work and skills.',
    tags: ['React', 'CSS', 'Vite', 'GitHub Pages'],
    github: 'https://github.com/thileepansolaiyan/portfolio',
    live: '#',
  },
  {
    title: 'Python Automation Scripts',
    description: 'Collection of Python scripts to automate daily tasks, data processing, and file management.',
    tags: ['Python', 'Automation'],
    github: 'https://github.com/thileepansolaiyan',
    live: null,
  },
  {
    title: 'Instagram Content Pipeline',
    description: 'A workflow for recording, editing, and scheduling video content for Instagram reels.',
    tags: ['Video Editing', 'Content Creation', 'Instagram'],
    github: null,
    live: 'https://instagram.com',
  },
]

export default function Projects() {
  return (
    <section className="projects section" id="projects">
      <h2 className="section-title">Projects</h2>
      <p className="section-sub">Things I've built and shipped</p>
      <div className="projects-grid">
        {projects.map(p => (
          <div className="project-card" key={p.title}>
            <div className="project-body">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="project-tags">
                {p.tags.map(t => <span key={t}>{t}</span>)}
              </div>
            </div>
            <div className="project-links">
              {p.github && <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
              {p.live && p.live !== '#' && <a href={p.live} target="_blank" rel="noreferrer">Live</a>}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
