# codie portfolio

개인 포트폴리오 정적 웹사이트 — GitHub Pages로 배포됩니다.

## 이 사이트는 어떻게 배포되는가

```
GitHub (main push)
    │
    ▼
GitHub Actions
    ├─ npm ci + build         ─→ dist/ 생성
    └─ actions/deploy-pages   ─→ GitHub Pages 배포
```

## 기술 스택

### 프론트엔드
- **Vite + React 18 + TypeScript** (strict mode)
- **Tailwind CSS v3** — 디자인
- **React Router v6** — SPA 라우팅 (HashRouter)

### CI/CD
- **GitHub Actions**
  - `ci.yml` (PR): lint → test → build
  - `deploy.yml` (main): build → GitHub Pages 배포

### 코드 품질
- TypeScript strict mode
- ESLint (typescript-eslint + react-hooks)
- Prettier
- Vitest (컴포넌트 스모크 테스트)

## 리포지터리 구조

```
codie_portfolio/
├── src/
│   ├── components/     # Navbar, Footer, Layout, ProjectCard, SkillMatrix
│   ├── pages/          # Hero, Projects, About, Contact
│   ├── data/           # projects.ts, skills.ts (TypeScript 상수)
│   └── types.ts        # Project, Skill 인터페이스
└── .github/
    └── workflows/
        ├── ci.yml      # PR: lint, test, build
        └── deploy.yml  # main push: build + GitHub Pages 배포
```

## 로컬 실행

```bash
npm install
npm run dev       # http://localhost:5173
npm run test:run  # 테스트 실행
npm run build     # 프로덕션 빌드
```

## 첫 배포 방법

1. GitHub 리포지터리 Settings → Pages → **Source: GitHub Actions** 선택
2. `main` 브랜치에 push → GitHub Actions가 자동 배포
3. 배포 URL: `https://codie0226.github.io/codie_portfolio/`

## 캐시 전략

Vite 빌드 시 `/assets/*` 파일명에 콘텐츠 해시가 포함되어 브라우저 캐시를 안전하게 활용합니다.
