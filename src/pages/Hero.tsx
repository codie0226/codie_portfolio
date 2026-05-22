import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-24 flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <p className="text-indigo-400 text-sm font-mono tracking-wider uppercase">
          Backend / DevOps Engineer
        </p>
        <h1 className="text-5xl sm:text-6xl font-bold text-white leading-tight tracking-tight">
          안녕하세요,
          <br />
          <span className="text-indigo-400">codie</span>입니다.
        </h1>
        <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
          인프라 자동화와 코드 품질에 진심인 백엔드/데브옵스 엔지니어입니다.
          <br />
          이 포트폴리오 자체가{' '}
          <a
            href="https://github.com/codie0226/codie_portfolio/tree/main/terraform"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400 hover:underline"
          >
            Terraform으로 프로비저닝
          </a>
          되고 GitHub Actions로 배포됩니다.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <a
          href="https://github.com/codie0226"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-colors text-sm"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/codie0226"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 rounded-lg border border-gray-700 text-gray-300 font-medium hover:border-gray-500 hover:text-white transition-colors text-sm"
        >
          LinkedIn
        </a>
        <a
          href="/resume.pdf"
          className="px-5 py-2.5 rounded-lg border border-gray-700 text-gray-300 font-medium hover:border-gray-500 hover:text-white transition-colors text-sm"
        >
          Resume PDF
        </a>
        <Link
          to="/projects"
          className="px-5 py-2.5 rounded-lg border border-indigo-700 text-indigo-400 font-medium hover:bg-indigo-950 transition-colors text-sm"
        >
          프로젝트 보기 →
        </Link>
      </div>

      <div className="mt-8 grid sm:grid-cols-3 gap-4">
        {[
          { label: 'IaC', desc: 'Terraform으로 모든 인프라 코드화' },
          { label: 'CI/CD', desc: 'GitHub Actions 자동 배포 파이프라인' },
          { label: '코드 품질', desc: 'TypeScript strict + ESLint + 테스트' },
        ].map(({ label, desc }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <p className="text-indigo-400 font-semibold text-sm mb-1">{label}</p>
            <p className="text-gray-500 text-sm">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
