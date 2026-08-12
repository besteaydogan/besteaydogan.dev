import { education } from '../../data/education'
import { Section } from '../Section/Section'
import './Education.css'

export function Education() {
  return (
    <Section id="education" title="Education" className="resume-section">
      <div className="resume-list">
        {education.map((item) => (
          <article className="education-item" key={`${item.institution}-${item.period}`}>
            <div className="education-item__heading">
              <h3>{item.institution}</h3>
              <p>{item.period}</p>
            </div>
            <p className="education-item__degree">{item.degree}</p>
            {item.location && (
              <p className="education-item__location">{item.location}</p>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}
