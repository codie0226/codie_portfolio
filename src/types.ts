export interface Project {
  id: string
  title: string
  description: string
  techStack: string[]
  githubUrl: string
  liveUrl?: string
  impact?: string
}

export interface Skill {
  name: string
  level: 'expert' | 'proficient' | 'learning'
  category: 'backend' | 'devops' | 'database' | 'language' | 'tool'
}
