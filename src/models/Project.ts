export interface Project {
  id: string
  number: string
  title: string
  metadata?: string
  description: string
  supportingDetail?: string
  engineeringHighlight?: string
  technologies: string[]
  githubUrl: string
  featured?: boolean
  result?: string
}
