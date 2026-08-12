import { projects } from '../../data/projects'
import { ProjectCard } from '../ProjectCard/ProjectCard'
import { Section } from '../Section/Section'
import './Projects.css'

export function Projects() {
  const featuredProject = projects.find((project) => project.featured)
  const standardProjects = projects.filter((project) => !project.featured)

  return (
    <Section id="projects" title="Selected Work" className="projects">
      {featuredProject && <ProjectCard project={featuredProject} />}
      <div className="projects__list">
        {standardProjects.map((project) => (
          <ProjectCard project={project} key={project.id} />
        ))}
      </div>
    </Section>
  )
}
