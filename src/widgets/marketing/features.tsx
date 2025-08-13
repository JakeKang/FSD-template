import { motion } from 'framer-motion';

import { Card } from '@/shared/ui/card';
import { Container } from '@/shared/ui/container';

const FEATURES = [
  {
    title: 'FSD 구조',
    desc: '파일이 어디 있을지 딱 보이게! 유지보수 부담은 쏙.',
  },
  { title: 'Tailwind v4', desc: '토큰 기반이라 테마 바꾸기도 가볍게.' },
  { title: 'React Query', desc: '데이터는 알아서 싱크, 우린 기능에만 집중.' },
  { title: '라우팅', desc: '페이지 추가도 “한 줄 등록” 감성.' },
];

export function Features() {
  return (
    <section>
      <Container>
        <motion.div
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.06 } },
          }}
        >
          {FEATURES.map((f) => (
            <motion.div
              key={f.title}
              variants={{
                hidden: { opacity: 0, y: 12 },
                show: { opacity: 1, y: 0 },
              }}
            >
              <Card title={f.title} className="min-h-40">
                <p className="text-gray-600">{f.desc}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
