# 브랜칭 전략

프론트엔드에는 짧은 생명 주기의 브랜치가 적합합니다. Trunk-Based Development(TBD)를 기본으로 권장합니다.

## 기본 브랜치

- `main`: 항상 배포 가능한 상태
- 릴리스 태그: `vX.Y.Z` (SemVer)

## 작업 브랜치 규칙

- 네이밍: `<type>/<scope>-<ticket|desc>`
  - 예) `feat/faq-search-123`, `fix/router-redirect`
- 타입: feat, fix, chore, docs, refactor, test, build
- 수명: 1~3일 내 머지 권장(작게, 자주)

## 머지 정책

- PR 필수, 1+ 승인
- CI 통과 필수(빌드/린트/타입체크)
- 리베이스 머지 혹은 squash 머지 권장(히스토리 단순화)

## 릴리스/핫픽스

- 릴리스 태그 후 배포
- 긴급 수정: `hotfix/<scope>` → 검증 후 `main`에 머지, 새 패치 태그 발행

## 기능 플래그(선택)

- 큰 기능은 점진적 배포: 환경변수/실험 플래그로 가시성 제어

## 커밋 메시지

- Conventional Commits:
  - `feat: FAQ 검색 추가`
  - `fix: 라우팅 404 처리 수정`
  - `chore: 의존성 업데이트`
