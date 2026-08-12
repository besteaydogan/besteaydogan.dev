import { socialLinks } from '../../data/links'
import './Hero.css'

export function Hero() {
  return (
    <div className="hero">
      <h1 className="hero__name">Beste Aydoğan</h1>
      <p className="hero__role">Computer Engineering Graduate</p>
      <p className="hero__intro">
        I’m focused on backend development, event-driven systems, and reliable
        data flows, primarily using Java and Spring Boot.
      </p>
      <nav className="hero__links" aria-label="Social links">
        {socialLinks.map((link) => (
          <a
            className="text-link"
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
  )
}
