import { render, screen } from '@testing-library/react'
import ProjectCard from '../components/ProjectCard'
import type { Project } from '../types'

const mockProject: Project = {
  id: 'test-project',
  title: '테스트 프로젝트',
  description: '테스트용 설명입니다.',
  techStack: ['Go', 'Terraform'],
  githubUrl: 'https://github.com/test/test',
  impact: '배포 시간 50% 단축',
}

describe('ProjectCard', () => {
  it('renders project title', () => {
    render(<ProjectCard project={mockProject} />)
    expect(screen.getByText('테스트 프로젝트')).toBeInTheDocument()
  })

  it('renders tech stack tags', () => {
    render(<ProjectCard project={mockProject} />)
    expect(screen.getByText('Go')).toBeInTheDocument()
    expect(screen.getByText('Terraform')).toBeInTheDocument()
  })

  it('renders impact when provided', () => {
    render(<ProjectCard project={mockProject} />)
    expect(screen.getByText(/배포 시간 50% 단축/)).toBeInTheDocument()
  })

  it('does not render live link when liveUrl is absent', () => {
    render(<ProjectCard project={mockProject} />)
    expect(screen.queryByText('Live')).not.toBeInTheDocument()
  })
})
