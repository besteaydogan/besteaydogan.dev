import type { Project } from '../models/Project'

export const projects: Project[] = [
  {
    id: 'recommendation-platform',
    number: '01',
    title: 'Recommendation Platform',
    description:
      'Event-driven recommendation backend that processes product-view events and generates personalized recommendations using browsing history and purchase data.',
    engineeringHighlight:
      'Database-backed idempotency combined with Kafka retry and dead-letter handling for reliable event processing.',
    technologies: [
      'Java 21',
      'Spring Boot',
      'Apache Kafka',
      'PostgreSQL',
      'Docker / Testcontainers',
    ],
    githubUrl: 'https://github.com/besteaydogan/recommendation-platform',
    featured: true,
  },
  {
    id: 'reco-engine',
    number: '02',
    title: 'RecoEngine',
    metadata: 'Software Development Internship · Mavinci',
    description:
      'Built asynchronous backend services for a personalized recommendation system, combining real-time user interaction events with product and browsing data.',
    supportingDetail:
      'Implemented Kafka-based event processing, PostgreSQL data access, Redis caching, validation, and backend–frontend integration.',
    technologies: ['Python', 'FastAPI', 'Apache Kafka', 'PostgreSQL', 'Redis'],
    githubUrl: 'https://github.com/besteaydogan/RecoEngine',
  },
  {
    id: 'ngo-donation-management-system',
    number: '03',
    title: 'NGO Donation Management System',
    description:
      'Developed a layered ASP.NET Core application for managing donation and aid workflows, with role-based access control, audit logging, PostgreSQL persistence, and REST APIs.',
    supportingDetail:
      'Implemented authorization for SystemAdmin, Volunteer, and Auditor roles together with authentication, audit logging, database persistence, and automated tests.',
    technologies: [
      '.NET 9',
      'ASP.NET Core MVC',
      'Entity Framework Core',
      'PostgreSQL',
      'xUnit',
    ],
    githubUrl:
      'https://github.com/besteaydogan/ngo-donation-management-system',
  },
  {
    id: 'smart-airvest',
    number: '04',
    title: 'Smart AirVest',
    metadata: 'Graduation Project',
    description:
      'Wearable fall-detection project combining inertial sensor processing, machine learning, and preparation for ESP32-S3 deployment.',
    result:
      '95.69% Accuracy · 91.25% F1-score using Leave-One-Subject-Out validation.',
    technologies: ['ESP32-S3', 'Python', 'scikit-learn', 'C++', 'SciPy'],
    githubUrl: 'https://github.com/besteaydogan/smart-vest-ai',
  },
]
