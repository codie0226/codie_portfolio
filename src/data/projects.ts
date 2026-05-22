import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'portfolio-infra',
    title: '개인 포트폴리오 인프라',
    description:
      'Terraform으로 S3 + CloudFront + ACM을 IaC로 정의하고 GitHub Actions CI/CD로 자동 배포하는 정적 웹사이트 호스팅 파이프라인.',
    techStack: ['Terraform', 'AWS S3', 'CloudFront', 'GitHub Actions', 'React', 'TypeScript'],
    githubUrl: 'https://github.com/codie0226/codie_portfolio',
    impact: 'main 브랜치 머지 1회로 인프라 프로비저닝부터 CDN 배포까지 완전 자동화',
  },
  // TODO: 공개할 프로젝트 추가 — "무엇을 자동화했고, 결과가 수치로 얼마였는가" 한 문장 작성 필수
]
