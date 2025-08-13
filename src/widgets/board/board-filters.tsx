import { Container } from '@/shared/ui/container';

export function BoardFilters() {
  return (
    <div className="border-b bg-white">
      <Container className="flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex w-full items-center gap-2 md:max-w-md">
          <input
            placeholder="제목이나 키워드를 검색해요"
            className="flex-1 rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-black/20"
          />
          <select className="rounded-md border px-3 py-2">
            <option>전체</option>
            <option>공지</option>
            <option>채용</option>
            <option>이벤트</option>
          </select>
        </div>
        <div className="text-sm text-gray-600">샘플 3건</div>
      </Container>
    </div>
  );
}
