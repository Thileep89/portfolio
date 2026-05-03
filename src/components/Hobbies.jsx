import './Hobbies.css'

const hobbies = [
  {
    icon: '🎬',
    title: 'Videography',
    description:
      'I love capturing life through a camera — from cinematic landscapes to everyday moments. Each video tells a story.',
  },
  {
    icon: '📱',
    title: 'Instagram Reels',
    description:
      'I create and edit short-form video content for Instagram, experimenting with transitions, music sync, and storytelling.',
  },
  {
    icon: '✂️',
    title: 'Video Editing',
    description:
      'Turning raw footage into polished videos is my craft. I enjoy color grading, sound design, and pacing.',
  },
  {
    icon: '🌍',
    title: 'Exploring',
    description:
      'I travel to find new perspectives and subjects to film, always on the lookout for the next great shot.',
  },
]

export default function Hobbies() {
  return (
    <section className="hobbies section" id="hobbies">
      <h2 className="section-title">Hobbies</h2>
      <p className="section-sub">Life beyond the code editor</p>
      <div className="hobbies-grid">
        {hobbies.map(h => (
          <div className="hobby-card" key={h.title}>
            <div className="hobby-icon">{h.icon}</div>
            <h3>{h.title}</h3>
            <p>{h.description}</p>
          </div>
        ))}
      </div>
      <div className="instagram-cta">
        <p>Follow my journey on Instagram</p>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="ig-button"
        >
          @thileepan — View on Instagram
        </a>
      </div>
    </section>
  )
}
