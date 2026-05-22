# codie portfolio

개인 포트폴리오 정적 웹사이트 — **인프라 코드 자체가 포트폴리오입니다.**

## 이 사이트는 어떻게 배포되는가

```
GitHub (main push)
    │
    ▼
GitHub Actions
    ├─ npm ci + build         ─→ dist/ 생성
    ├─ terraform apply        ─→ S3 + CloudFront (terraform/ 변경 시만)
    ├─ aws s3 sync dist/ ...  ─→ 정적 파일 S3 업로드
    └─ cloudfront invalidate  ─→ /index.html 캐시 무효화
```

모든 인프라는 콘솔 클릭 없이 코드로 정의됩니다.

## 기술 스택

### 프론트엔드
- **Vite + React 18 + TypeScript** (strict mode)
- **Tailwind CSS v3** — 디자인
- **React Router v6** — SPA 라우팅

### 인프라 (IaC)
- **Terraform >= 1.5** — 모든 AWS 리소스 코드화
- **S3** — 정적 파일 호스팅 (퍼블릭 접근 완전 차단, CloudFront OAC만 허용)
- **CloudFront** — CDN + HTTPS + SPA 라우팅 지원 (403/404 → index.html)
- **S3 Remote State + DynamoDB Lock** — Terraform 상태 관리

### CI/CD
- **GitHub Actions**
  - `ci.yml` (PR): lint → test → build
  - `deploy.yml` (main): build → terraform apply → S3 sync → CF invalidation
- **OIDC 인증** — 장기 AWS 키 없음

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
├── terraform/          # ← 인프라 정의 (이게 포트폴리오의 일부)
│   ├── main.tf              # providers, S3 backend
│   ├── s3.tf                # S3 bucket + OAC bucket policy
│   ├── cloudfront.tf        # CloudFront distribution + OAC + SPA error response
│   ├── variables.tf
│   ├── outputs.tf
│   └── iam-policy-deploy.json  # GitHub Actions용 최소 IAM 권한 정의
├── .github/
│   └── workflows/
│       ├── ci.yml      # PR: lint, test, build
│       └── deploy.yml  # main push: build + deploy
└── scripts/
    └── bootstrap.sh    # Terraform state 백엔드 초기 생성
```

## 로컬 실행

```bash
npm install
npm run dev       # http://localhost:5173
npm run test:run  # 테스트 실행
npm run build     # 프로덕션 빌드
```

## 첫 배포 방법

```bash
# 1. Terraform 상태 백엔드 생성 (최초 1회)
./scripts/bootstrap.sh

# 2. Terraform 초기화 + 인프라 생성
cd terraform
terraform init
terraform apply

# 3. 빌드 + S3 배포
npm run build
aws s3 sync dist/ s3://$(terraform output -raw s3_bucket_name) --delete

# 4. CloudFront 캐시 무효화
aws cloudfront create-invalidation \
  --distribution-id $(terraform output -raw cloudfront_distribution_id) \
  --paths "/index.html"

# 5. GitHub Actions OIDC 설정 (아래 "GitHub Actions IAM 설정" 참고)
```

## GitHub Actions IAM 설정

GitHub Actions가 AWS에 접근하려면 OIDC Identity Provider + IAM Role이 필요합니다.

### 1. AWS에서 GitHub OIDC Provider 생성

IAM → Identity providers → Add provider:
- Provider type: `OpenID Connect`
- Provider URL: `https://token.actions.githubusercontent.com`
- Audience: `sts.amazonaws.com`

### 2. IAM Role 생성

**Trust policy** (이 리포지터리의 main 브랜치만 허용):

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": {
      "Federated": "arn:aws:iam::ACCOUNT_ID:oidc-provider/token.actions.githubusercontent.com"
    },
    "Action": "sts:AssumeRoleWithWebIdentity",
    "Condition": {
      "StringEquals": {
        "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
        "token.actions.githubusercontent.com:sub": "repo:codie0226/codie_portfolio:ref:refs/heads/main"
      }
    }
  }]
}
```

**Permission policy**: `terraform/iam-policy-deploy.json` 참고.

각 Statement가 하는 일:
- `TerraformStateRead` — S3 state 버킷 읽기/쓰기 (terraform init/apply)
- `TerraformStateLock` — DynamoDB 상태 잠금 (terraform apply 중복 방지)
- `SiteBucketManage` — 사이트 S3 버킷 생성/수정 + 파일 동기화
- `CloudFrontManage` — CloudFront 배포 생성/수정 + 캐시 무효화

### 3. GitHub Secrets 등록

```
AWS_ROLE_ARN                 = arn:aws:iam::ACCOUNT_ID:role/ROLE_NAME
S3_BUCKET_NAME               = codie-portfolio-site
CLOUDFRONT_DISTRIBUTION_ID   = terraform output -raw cloudfront_distribution_id
```

## 캐시 전략

| 리소스 | Cache-Control | 이유 |
|--------|---------------|------|
| `index.html` | `no-cache` | 항상 최신 버전 보장 |
| `/assets/*` | `max-age=31536000, immutable` | Vite 콘텐츠 해시 파일명으로 영구 캐시 안전 |

배포 시 `/index.html`만 CloudFront 무효화 → 일반 배포 ~1분 완료.
