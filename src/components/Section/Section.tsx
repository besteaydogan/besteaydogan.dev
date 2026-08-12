import type { ReactNode } from 'react'
import './Section.css'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
  className?: string
}

export function Section({ id, title, children, className = '' }: SectionProps) {
  const classes = ['content-section', className].filter(Boolean).join(' ')

  return (
    <section className={classes} id={id} aria-labelledby={`${id}-title`}>
      <h2 className="section-label" id={`${id}-title`}>
        {title}
      </h2>
      {children}
    </section>
  )
}
