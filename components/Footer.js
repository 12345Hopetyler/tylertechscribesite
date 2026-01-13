export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <small>© {currentYear} Hope Chirwa — Web Builder. Built with Next.js & React</small>
      </div>
    </footer>
  )
}
