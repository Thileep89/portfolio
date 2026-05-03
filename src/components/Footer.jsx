import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <p>Built with React · Deployed on GitHub Pages</p>
      <p className="footer-copy">© {new Date().getFullYear()} Thileepan Solaiyan</p>
    </footer>
  )
}
