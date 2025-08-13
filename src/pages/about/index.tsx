import { Container } from '@/shared/ui/container';
import { PageHeader } from '@/shared/ui/page-header';
import { Section } from '@/shared/ui/section';

export function AboutPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        title="우리는 이렇게 만들어요"
        description="복잡함은 덜고 즐거움은 더한, 가벼운 FSD 흐름을 지향합니다."
      />
      <Container className="space-y-8">
        <Section title="사명">
          <p className="text-gray-700">
            기술로 가치를 만들고, 팀의 시간을 아낍니다.
          </p>
        </Section>
        <Section title="핵심 가치">
          <ul className="list-disc space-y-1 pl-6 text-gray-700">
            <li>고객 중심 — 사용자의 시간을 아끼는 제품</li>
            <li>지속 가능한 품질 — 작게, 자주, 안전하게</li>
            <li>투명한 협업 — 맥락과 이유를 남기는 문화</li>
          </ul>
        </Section>
        <Section title="연혁">
          <ul className="list-disc space-y-1 pl-6 text-gray-700">
            <li>2021 — 회사 설립</li>
            <li>2023 — 제품 1.0 출시</li>
            <li>2025 — 글로벌 확장</li>
          </ul>
        </Section>
      </Container>
    </div>
  );
}
