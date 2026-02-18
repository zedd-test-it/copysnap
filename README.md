# CopySnap — 스냅 한 번에, 팔리는 카피

AI 기반 마케팅 카피라이팅 자동화 SaaS 애플리케이션.

## 1. 개요 (Overview)
- **목표**: 사용자가 주제(Topic)와 다양한 타겟팅 옵션(플랫폼, 톤앤매너, 타겟 독자)을 입력하면, **OpenAI API(GPT-4o)** 와 자체 **마케팅 글쓰기 방법론(`docs/references/marketing-writing-guide.md`)** 을 결합하여 플랫폼별 최적화된 마케팅 문구, 제목, 해시태그 등을 자동으로 생성.
- **핵심 가치**: 높은 클릭률(CTR)과 독자 참여를 유도하는 "팔리는 글쓰기" 자동화.
- **AI 동작 원리**: 사용자의 입력값 + 플랫폼별 시스템 프롬프트 + 마케팅 설득 엔진 로직(AIDA/PAS/FAB 프레임워크, 행동경제학 Modifier, 언어 스타일링 규칙)을 OpenAI API에 전달하여 전문 카피라이터 수준의 결과물을 생성.
- **타겟 유저**: 마케터, 콘텐츠 크리에이터, 1인 기업가, 블로거, 작가.

## 2. 기술 스택 (Tech Stack)

| 카테고리 | 기술 | 버전 |
|---|---|---|
| Framework | Next.js (App Router) | 16.1.6 |
| Language | TypeScript | ^5 |
| Runtime | React | 19.2.3 |
| Styling | Tailwind CSS | ^4 |
| UI Components | Shadcn UI + Radix UI + Lucide Icons | latest |
| State Management | Zustand (with localStorage persist) | ^5.0.11 |
| AI SDK | Vercel AI SDK (`ai` + `@ai-sdk/openai`) | ^6.0.90 / ^3.0.29 |
| AI Model | OpenAI GPT-4o | — |
| 마케팅 지식 베이스 | `docs/references/marketing-writing-guide.md` | — |

## 3. 빠른 시작 (Quick Start)

```bash
# 1. 의존성 설치
npm install

# 2. 환경변수 설정
cp .env.local.example .env.local
# .env.local에 OPENAI_API_KEY 입력

# 3. 개발 서버 실행
npm run dev

# 4. 브라우저 접속
# http://localhost:3000
```

### 환경변수

| 변수명 | 필수 | 설명 |
|---|---|---|
| `OPENAI_API_KEY` | Y | OpenAI API 키 |
| `NEXT_PUBLIC_BASE_URL` | N | 프로덕션 URL (기본: https://copysnap.vercel.app) |

## 4. 프로젝트 구조

```
src/
├── app/
│   ├── layout.tsx           # 루트 레이아웃 (메타데이터, 폰트, 프로바이더)
│   ├── globals.css          # 글로벌 스타일, 브랜드 CSS 변수
│   ├── robots.ts            # robots.txt 생성
│   ├── sitemap.ts           # sitemap.xml 생성
│   ├── manifest.ts          # PWA manifest
│   ├── (main)/
│   │   ├── layout.tsx       # AppShell 레이아웃
│   │   ├── page.tsx         # 카피 생성 페이지 (메인)
│   │   ├── loading.tsx      # 라우트 전환 로딩
│   │   ├── history/page.tsx # 보관함 페이지
│   │   └── settings/page.tsx# 설정 페이지
│   └── api/generate/route.ts # AI 생성 API 엔드포인트
├── components/
│   ├── layout/              # AppShell, Header, Sidebar, BottomNav
│   ├── input-form/          # GenerateForm, TopicInput, PlatformSelector 등 8개 입력 모듈
│   ├── output-card/         # CopyResult (인라인 편집), ResultSkeleton
│   ├── history/             # HistoryCard
│   ├── preset/              # PresetCard
│   └── ui/                  # Shadcn UI 컴포넌트 (13개)
├── hooks/
│   ├── use-copy-generator.ts # AI 생성 + 히스토리 자동 저장
│   └── use-theme.ts          # 테마 관리
├── store/
│   ├── generate-store.ts    # 8개 입력 폼 상태 (Zustand)
│   ├── history-store.ts     # 히스토리 CRUD + persist
│   ├── preset-store.ts      # 프리셋 CRUD + persist
│   └── theme-store.ts       # 다크/라이트 테마 + persist
├── lib/
│   ├── prompts.ts           # 시스템 프롬프트 빌더 (마케팅 방법론 주입)
│   ├── constants.ts         # 상수 데이터 (플랫폼, 톤, 업종 등)
│   └── utils.ts             # cn() 유틸리티
├── types/
│   └── index.ts             # TypeScript 타입 정의
docs/
├── BRAND_GUIDE.md           # 브랜드 아이덴티티 가이드
├── WIREFRAME.md             # 모바일 퍼스트 와이어프레임
└── references/
    └── marketing-writing-guide.md # 마케팅 설득 엔진 로직
```

## 5. 핵심 기능

### A. 입력 모듈 (8개 입력 옵션)
- **기본**: 주제 입력, 플랫폼 선택 (블로그/인스타/유튜브/이메일/소설), 톤앤매너, 타겟 독자
- **고급**: 캠페인 목적, 고객 인식 단계 (Schwartz 5단계), 업종, 콘텐츠 길이

### B. AI 생성 엔진
- OpenAI GPT-4o + 자체 마케팅 방법론 주입
- 8개 입력 변수를 동적 시스템 프롬프트에 조합
- 구조화 JSON 출력: Hook Title (5개), One-Liner, Body, CTA, Hashtags (10~20개)

### C. 결과물 출력
- 섹션별 Card UI + 등장 애니메이션
- 개별/전체 복사 (클립보드)
- 인라인 편집 (hover → 편집 모드)
- 재생성
- 스켈레톤 로딩

### D. 보관함 & 프리셋
- 생성 결과 자동 저장 (localStorage persist)
- 검색, 즐겨찾기, 플랫폼 필터
- 프리셋 저장/원탭 적용

### E. 접근성 & SEO
- Skip Navigation, aria-label, aria-pressed, aria-current
- 시맨틱 HTML (nav, main, header, aside, fieldset)
- robots.txt, sitemap.xml, PWA manifest
- Open Graph + Twitter Card 메타데이터

## 6. 개발 구현 단계 (Development Phases)

| Phase | 내용 | 상태 |
|---|---|---|
| 0 | 브랜드 아이덴티티 & 디자인 시스템 | ✅ 완료 |
| 1 | 프로젝트 기초 세팅 | ✅ 완료 |
| 2 | UI 공통 컴포넌트 & 모바일 쉘 | ✅ 완료 |
| 3 | 입력 모듈 (8개 입력 옵션) | ✅ 완료 |
| 4 | AI 생성 엔진 (OpenAI + Marketing Guide) | ✅ 완료 |
| 5 | 결과물 출력 UI | ✅ 완료 |
| 6 | 저장 및 이력 (History & Preset) | ✅ 완료 |
| 7 | 최적화 & QA | ✅ 완료 |

## 7. 검증 방법

```bash
# 타입 체크 + 빌드
npm run build

# 개발 서버에서 수동 테스트
npm run dev
```

### 수동 테스트 체크리스트
- [ ] 주제 입력 → 플랫폼/톤 선택 → 카피 생성
- [ ] 고급 설정 (캠페인 목적, 인식 단계, 업종, 길이) 적용
- [ ] 생성 결과 인라인 편집
- [ ] 개별/전체 복사 확인
- [ ] 보관함에서 검색, 필터, 즐겨찾기, 삭제
- [ ] 프리셋 저장 → 원탭 적용
- [ ] 다크/라이트 테마 전환
- [ ] 모바일 (375px) / 태블릿 (768px) / 데스크톱 (1440px) 반응형
