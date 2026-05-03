import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const { name, email, message } = form
    const mailto = `mailto:thileepmca89@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`
    window.location.href = mailto
    setSent(true)
  }

  return (
    <section className="contact section" id="contact">
      <h2 className="section-title">Contact</h2>
      <p className="section-sub">Let's build something together</p>
      <div className="contact-wrapper">
        <div className="contact-info">
          <div className="contact-item">
            <span className="contact-icon">✉️</span>
            <a href="mailto:thileepmca89@gmail.com">thileepmca89@gmail.com</a>
          </div>
          <div className="contact-item">
            <span className="contact-icon">🐙</span>
            <a href="https://github.com/thileepansolaiyan" target="_blank" rel="noreferrer">github.com/thileepansolaiyan</a>
          </div>
          <div className="contact-item">
            <span className="contact-icon">📸</span>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          {sent && <div className="success-msg">Opening your mail client...</div>}
          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows={5}
            value={form.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  )
}
