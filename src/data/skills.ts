import type { Skill } from '../types'

export const skills: Skill[] = [
  // Backend
  { name: 'Go', level: 'proficient', category: 'language' },
  { name: 'Python', level: 'proficient', category: 'language' },
  { name: 'Java', level: 'proficient', category: 'language' },
  // DevOps / Infra
  { name: 'Terraform', level: 'proficient', category: 'devops' },
  { name: 'AWS', level: 'proficient', category: 'devops' },
  { name: 'Docker', level: 'proficient', category: 'devops' },
  { name: 'Kubernetes', level: 'proficient', category: 'devops' },
  { name: 'GitHub Actions', level: 'proficient', category: 'devops' },
  // Database
  { name: 'PostgreSQL', level: 'proficient', category: 'database' },
  { name: 'Redis', level: 'proficient', category: 'database' },
  // Tools
  { name: 'Linux', level: 'proficient', category: 'tool' },
  { name: 'Git', level: 'expert', category: 'tool' },
]
