import { socialLinks } from '../../data/links'
import './Footer.css'

export function Footer() {
  return (
    <footer className="site-footer page-shell">
      <div className="site-footer__inner">
        <p>© 2026 Beste Aydoğan</p>
        <nav className="site-footer__links" aria-label="Footer links">
          {socialLinks.map((link) => (
            <a
              href={link.href}
              key={link.label}
              {...(link.external
                ? { target: '_blank', rel: 'noreferrer' }
                : {})}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
