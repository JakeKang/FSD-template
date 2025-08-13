# FSD 한눈에 보기

FSD(Feature-Sliced Design)는 프론트엔드 코드를 기능 중심으로 분해해 확장성과 유지보수성을 높이는 설계 방법입니다. 이 템플릿은 기업 웹사이트에 특화된 최소한의 규칙과 예시를 제공합니다.

## 목표

- 명확한 책임 분리: 페이지/위젯/피처/엔티티/공용
- 독립적 변경: 기능 추가/수정이 다른 영역에 최소 영향
- 예측 가능한 경로: 무언가가 어디 있는지 즉시 알 수 있음

## 계층 구조

- pages: 라우팅 대상 화면. 오케스트레이션만 담당
- widgets: 여러 엔티티/피처를 조합한 섹션(히어로/보드리스트 등)
- features: 유스케이스(검색/폼/토글/인증 등). 입출력에 집중
- entities: 도메인 모델/타입/스토어/서비스(API)
- shared: 공용 UI/유틸/라우터/스타일

```
src/
  pages/
  widgets/
  features/
  entities/
  shared/
```

## 예시 흐름(FAQ)

- entities/faq: `FaqItem` 타입과 데이터 소스
- features/faq/search: 검색 훅(쿼리/카테고리/필터)
- widgets/faq: `faq-filters`, `faq-list`로 UI 구성
- pages/faq: 위젯 조합 + 라우팅

## 이름 규칙 가이드

- 도메인/유스케이스를 경로에 드러냅니다: `features/board/list`, `entities/user/auth`
- 컴포넌트는 목적이 보이도록: `AppHeader`, `BoardList`, `PageHeader`

## 언제 무엇을 사용하나요?

- 새로운 화면 → pages + 필요한 widgets/features/entities
- 재사용 가능한 UI → shared/ui
- 도메인 상태/타입/API → entities/<domain>
- 화면 내 섹션 분리/조합 → widgets/<domain>
- 사용자 상호작용/흐름 → features/<domain>/<usecase>

## 추가 학습 자료

- 공식 문서/사례를 병행해보세요.
  - feature-sliced.design
  - atomic design, clean architecture 개념 참고
