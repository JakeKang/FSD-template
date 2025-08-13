import { Container } from '@/shared/ui/container';

const METRICS = [
  { label: '예제 컴포넌트', value: '20+' },
  { label: '페이지 추가 시간', value: '~10분' },
  { label: '학습 곡선', value: '부드러움' },
  { label: '개발자 미소', value: '😊' },
];

export function Metrics() {
  return (
    <section className="bg-white">
      <Container>
        <ul className="grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
          {METRICS.map((m) => (
            <li key={m.label} className="text-center">
              <div className="text-2xl font-semibold">{m.value}</div>
              <div className="text-gray-600">{m.label}</div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
