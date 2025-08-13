import { motion } from 'framer-motion';

import { Button } from '@/shared/ui/button';
import { Container } from '@/shared/ui/container';

export function CTA() {
  return (
    <section className="bg-gradient-to-r from-indigo-50 to-rose-50">
      <Container className="flex flex-col items-center gap-3 py-10 text-center md:py-12">
        <motion.h2
          className="text-2xl font-semibold"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          지금 바로 페이지 하나 만들어 볼까요?
        </motion.h2>
        <motion.p
          className="max-w-xl text-gray-700"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.05 }}
        >
          가이드만 따라도 10분이면 새 페이지가 완성됩니다.
        </motion.p>
        <motion.div
          className="flex gap-2"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Button onClick={() => (window.location.href = '/faq')}>
            FAQ 예시 보기
          </Button>
          <Button
            variant="ghost"
            onClick={() => (window.location.href = '/board')}
          >
            소식 둘러보기
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
