import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="about">
      <div className="hero-content">
        <div className="hero-avatar">T</div>
        <h1>Hi, I'm <span className="highlight">Thileepan</span></h1>
        <p className="hero-tagline">Developer · Content Creator · Lifelong Learner</p>
        <p className="hero-bio">
          I build web applications and capture moments through my lens.
          Passionate about clean code and creative storytelling.
        </p>
        <div className="hero-buttons">
          <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            View Projects
          </button>
          <button className="outline" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Contact Me
          </button>
        </div>
      </div>
    </section>
  )
}
