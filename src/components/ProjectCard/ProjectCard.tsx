import type { Project } from '../../models/Project'
import './ProjectCard.css'

interface ProjectCardProps {
  project: Project
}

const architectureSteps = [
  'Product View',
  'Kafka',
  'Consumer',
  'PostgreSQL',
  'Recommendation Service',
  'REST API',
]

function ArchitectureFlow() {
  return (
    <div
      className="architecture"
      role="img"
      aria-label="Recommendation platform data flow: Product View, Kafka, Consumer, PostgreSQL, Recommendation Service, REST API"
    >
      {architectureSteps.map((step, index) => (
        <div className="architecture__step" key={step}>
          <div className="architecture__node">{step}</div>
          {index < architectureSteps.length - 1 && (
            <span className="architecture__arrow" aria-hidden="true">
              ↓
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

export function ProjectCard({ project }: ProjectCardProps) {
  const className = [
    'project-card',
    project.featured ? 'project-card--featured' : 'project-card--standard',
    project.id === 'smart-airvest' ? 'project-card--compact' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <div className="project-card__content">
      <div className="project-card__heading-row">
        <h3 className="project-card__title">
          <span className="project-card__number">{project.number} — </span>
          {project.title}
        </h3>
        {project.metadata && (
          <p className="project-card__metadata">{project.metadata}</p>
        )}
      </div>

      <p className="project-card__description">{project.description}</p>

      {project.supportingDetail && (
        <p className="project-card__detail">{project.supportingDetail}</p>
      )}

      {project.engineeringHighlight && (
        <div className="project-card__fact">
          <span className="project-card__fact-label">Engineering Highlight:</span>
          <p>{project.engineeringHighlight}</p>
        </div>
      )}

      {project.result && (
        <p className="project-card__detail">{project.result}</p>
      )}

      <div className="project-card__footer">
        <div className="project-card__technologies">
          {project.featured && (
            <span className="project-card__fact-label">Technologies:</span>
          )}
          <p>{project.technologies.join(' · ')}</p>
        </div>
        <a
          className="text-link project-card__source"
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${project.title} source code on GitHub`}
        >
          View Source
        </a>
      </div>
    </div>
  )

  return (
    <article className={className}>
      {content}
      {project.featured && <ArchitectureFlow />}
    </article>
  )
}
