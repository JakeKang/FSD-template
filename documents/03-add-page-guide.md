# 새 페이지 추가 가이드 (FSD 맵)

이 문서는 새로운 페이지를 FSD 구조에 맞춰 추가하는 실전 절차와 위치를 안내합니다.

## 1) 라우트 생성

- 위치: `src/pages/<name>/index.tsx`
- 역할: 화면 조합(오케스트레이션). 데이터/상태는 하위 계층에서 가져오기

예)

```tsx
// src/pages/faq/index.tsx
import { faqMockData } from '@/entities/faq';
import { useFaqSearch } from '@/features/faq/search';
import { Container } from '@/shared/ui/container';
import { PageHeader } from '@/shared/ui/page-header';
import { FaqFilters } from '@/widgets/faq/faq-filters';
import { FaqList } from '@/widgets/faq/faq-list';

export function FaqPage() {
  const { query, setQuery, category, setCategory, filtered } =
    useFaqSearch(faqMockData);
  return (
    <div className="space-y-0">
      <PageHeader title="FAQ" description="자주 묻는 질문을 모았습니다." />
      <div className="border-b bg-white">
        <Container className="py-4">
          <FaqFilters
            query={query}
            setQuery={setQuery}
            category={category}
            setCategory={setCategory}
          />
        </Container>
      </div>
      <Container className="py-8">
        <FaqList items={filtered} />
      </Container>
    </div>
  );
}
```

## 2) 라우터에 등록

- 위치: `src/shared/router/app-router.tsx`
- 예: `{ path: 'faq', element: <FaqPage /> }`

## 3) 위젯 분리(선택)

- 위치: `src/widgets/<domain>/<widget>.tsx`
- 역할: 섹션 단위 UI(리스트, 헤더, 폼 등)

## 4) 피처 설계(선택)

- 위치: `src/features/<domain>/<usecase>`
- 역할: 상호작용/유스케이스(검색/정렬/폼 제출 등). 입출력 인터페이스에 집중

## 5) 엔티티 정의(필요 시)

- 위치: `src/entities/<domain>`
- 역할: 타입/스토어/서비스(API)

## 6) 공용 UI 사용

- 위치: `src/shared/ui`
- 역할: `Container`, `Section`, `Button`, `Card`, `Accordion` 등 재사용 컴포넌트

## 네이밍 팁

- 폴더는 목적 중심: `features/board/list`, `widgets/board/board-list`
- 컴포넌트는 용도 드러내기: `AppHeader`, `PageHeader`, `BoardFilters`

## 체크리스트

- [ ] 페이지 생성: `pages/<name>/index.tsx`
- [ ] 라우터 등록: `shared/router/app-router.tsx`
- [ ] 필요한 위젯/피처/엔티티 추가
- [ ] 네비게이션 링크 추가: `widgets/navigation/app-header.tsx`
- [ ] 스타일/접근성 확인(Tailwind v4 유틸, aria 속성 등)
