import SkillMatrix from '../components/SkillMatrix'
import { skills } from '../data/skills'

export default function About() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16 flex flex-col gap-12">
      <div>
        <h2 className="text-3xl font-bold text-white mb-6">About</h2>
        <div className="prose prose-invert max-w-none">
          <p className="text-gray-300 leading-relaxed text-lg">
            백엔드/데브옵스 엔지니어로서 인프라 자동화와 시스템 설계에 집중합니다.
            코드로 인프라를 정의하고, 반복 작업을 자동화하는 것이 습관입니다.
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-white mb-6">기술 스택</h3>
        <SkillMatrix skills={skills} />
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
        <h3 className="text-xl font-semibold text-white mb-4">
          이 포트폴리오의 인프라
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          이 사이트 자체가 DevOps 스킬의 쇼케이스입니다.
          콘솔 클릭 없이 코드 한 줄로 전체 인프라를 프로비저닝합니다.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          {[
            {
              title: 'Infrastructure as Code',
              body: 'Terraform >= 1.5 — S3(OAC) + CloudFront + ACM(us-east-1) + DynamoDB state lock',
            },
            {
              title: 'CI/CD Pipeline',
              body: 'GitHub Actions — PR: lint/test/build, main: terraform apply + S3 sync + CF invalidation',
            },
            {
              title: 'Hosting',
              body: 'AWS S3 정적 파일 + CloudFront CDN + HTTPS (ACM 자동 갱신)',
            },
            {
              title: 'Code Quality',
              body: 'TypeScript strict + ESLint (typescript-eslint) + Prettier + Vitest',
            },
          ].map(({ title, body }) => (
            <div key={title} className="border border-gray-800 rounded-lg p-4">
              <p className="text-indigo-400 font-medium mb-1">{title}</p>
              <p className="text-gray-500">{body}</p>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <a
            href="https://github.com/codie0226/codie_portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            전체 소스코드 및 terraform/ 디렉토리 보기 →
          </a>
        </div>
      </div>
    </section>
  )
}
