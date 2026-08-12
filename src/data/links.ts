export interface SocialLink {
  label: string
  href: string
  external: boolean
}

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/besteaydogan',
    external: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/besteaydogan/',
    external: true,
  },
  {
    label: 'Email',
    href: 'mailto:bbesteaydogan@gmail.com',
    external: false,
  },
]
