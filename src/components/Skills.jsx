import './Skills.css'

const skillGroups = [
  {
    category: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    skills: ['Python', 'Node.js', 'REST APIs'],
  },
  {
    category: 'Tools & DevOps',
    skills: ['Git', 'GitHub', 'VS Code', 'Vite'],
  },
  {
    category: 'Creative',
    skills: ['Video Editing', 'Instagram Reels', 'Content Creation', 'Storytelling'],
  },
]

export default function Skills() {
  return (
    <section className="skills section" id="skills">
      <h2 className="section-title">Skills</h2>
      <p className="section-sub">What I bring to the table</p>
      <div className="skills-grid">
        {skillGroups.map(group => (
          <div className="skill-card" key={group.category}>
            <h3>{group.category}</h3>
            <div className="skill-tags">
              {group.skills.map(skill => (
                <span className="tag" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
