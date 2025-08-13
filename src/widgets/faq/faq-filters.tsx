import type { FaqItem } from '@/entities/faq';

type FaqFiltersProps = {
  query: string;
  setQuery: (v: string) => void;
  category: 'all' | FaqItem['category'];
  setCategory: (v: 'all' | FaqItem['category']) => void;
};

export function FaqFilters({
  query,
  setQuery,
  category,
  setCategory,
}: FaqFiltersProps) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="검색어를 입력하세요"
        className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-black/20 md:max-w-md"
      />
      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value as FaqFiltersProps['category'])
        }
        className="rounded-md border px-3 py-2"
      >
        <option value="all">전체</option>
        <option value="general">일반</option>
        <option value="product">제품</option>
        <option value="pricing">요금</option>
        <option value="security">보안</option>
      </select>
    </div>
  );
}
