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
      <PageHeader
        title="FAQ"
        description="궁금했던 것들, 짧고 쉽게 답해드려요."
      />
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
