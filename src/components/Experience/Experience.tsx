import { experiences } from '../../data/experiences'
import { Section } from '../Section/Section'
import './Experience.css'

export function Experience() {
  return (
    <Section id="experience" title="Experience" className="resume-section">
      <div className="resume-list">
        {experiences.map((experience) => (
          <article className="experience-item" key={`${experience.company}-${experience.role}`}>
            <div className="experience-item__heading">
              <h3>{experience.role}</h3>
              <p>
                {experience.company} · {experience.period}
              </p>
            </div>
            <p className="experience-item__description">{experience.description}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
