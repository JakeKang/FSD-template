import { motion } from 'framer-motion';

import { Card } from '@/shared/ui/card';
import { Container } from '@/shared/ui/container';

const TESTIMONIALS = [
  {
    name: 'A',
    role: '프론트엔드 개발자',
    quote: '파일 구조가 깔끔해서 바로 적응했어요.',
  },
  {
    name: 'B',
    role: '프로덕트 디자이너',
    quote: '토큰 기반 스타일이라 테마 작업이 쉬워요.',
  },
  {
    name: 'C',
    role: '리드 엔지니어',
    quote: '페이지 추가가 단순해서 리뷰 속도가 빨라졌습니다.',
  },
];

export function Testimonials() {
  return (
    <section aria-label="사용자 후기">
      <Container>
        <motion.div
          className="grid grid-cols-1 gap-4 md:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {TESTIMONIALS.map((t) => (
            <motion.div
              key={t.name}
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0 },
              }}
            >
              <Card title={`${t.name} · ${t.role}`} className="min-h-40">
                <p className="text-gray-700">“{t.quote}”</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
