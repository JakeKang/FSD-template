import { Container } from '@/shared/ui/container';
import { PageHeader } from '@/shared/ui/page-header';
import { Section } from '@/shared/ui/section';
import { BoardFilters } from '@/widgets/board/board-filters';
import { BoardList } from '@/widgets/board/board-list';

export function BoardPage() {
  return (
    <div className="space-y-0">
      <PageHeader
        title="소식 모아보기"
        description="공지/채용/이벤트 소식을 한눈에. 지금은 목업으로 가볍게 구성했어요."
      />
      <BoardFilters />
      <Container className="space-y-8 py-8">
        <Section>
          <BoardList />
        </Section>
      </Container>
    </div>
  );
}
