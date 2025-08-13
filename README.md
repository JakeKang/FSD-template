# FSD Template (React + Vite + Tailwind v4)

기업용 웹사이트를 빠르게 시작할 수 있는 FSD 아키텍처 템플릿입니다. 라우팅/상태/스타일/빌드가 기본 구성되어 있으며, 확장에 유리한 디렉터리 구조를 제공합니다.

## 실행

```bash
pnpm install
pnpm dev
```

프로덕션 빌드/미리보기:

```bash
pnpm build
pnpm preview
```

## 기술 스택

- React 19, Vite 7, TypeScript 5
- Tailwind CSS v4 + @tailwindcss/vite
- React Router, TanStack Query, Axios, Zod
- Framer Motion(마케팅 섹션에 경량 애니메이션 적용)
- ESLint, Prettier(+정렬 플러그인)

## FSD 디렉터리 구조

```
src/
  app/            # 엔트리/전역 프로바이더(필요 시)
  pages/          # 라우팅 대상 페이지 (Home, About, Board, FAQ, ...)
  widgets/        # 페이지 섹션 단위(헤더/푸터/보드리스트/히어로 등)
  features/       # 유스케이스 단위(검색/폼/상태 훅 등)
  entities/       # 도메인 모델/타입/스토어/서비스
  shared/         # 공용 UI, lib, api, router 등
```

예시 라우트: `/`, `/about`, `/board`, `/faq`

## 개발 가이드 요약

- 새 페이지는 `pages/<name>`에 생성하고 라우터(`shared/router/app-router.tsx`)에 등록합니다.
- 복잡한 섹션은 `widgets/<domain>`으로 분리합니다.
- 도메인 타입/상태는 `entities/<domain>` 아래에 둡니다.
- 유스케이스 훅/상태는 `features/<domain>/<usecase>`에 둡니다.
- 공용 컴포넌트는 `shared/ui`로 두고, 설계 토큰은 `src/index.css`의 `@theme`에서 정의합니다.
- 다크모드 토글: `shared/ui/theme-toggle.tsx` (HTML `data-theme` 기반)

## 코드 스타일

- Prettier 설정은 `.prettierrc`에 포함되며, 정렬 플러그인을 사용합니다.

```bash
pnpm format
```

## 배포

- 정적 배포(CDN/객체 스토리지) 또는 프레임워크형 플랫폼(Vercel/Netlify)에서 `pnpm build` 결과의 `dist/`를 사용합니다.
- 상세 가이드는 `documents/`를 참고하세요.

## 문서

- `documents/01-fsd-overview.md` — FSD 개요/학습 자료
- `documents/02-deploy-guide.md` — 배포/운영 가이드
- `documents/03-add-page-guide.md` — 새 페이지 추가 가이드(FSD 맵)
- `documents/04-branching-strategy.md` — 브랜칭 전략
- `documents/05-code-review-guidelines.md` — 코드 리뷰 규칙
