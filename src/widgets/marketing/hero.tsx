import { motion } from 'framer-motion';

import { Button } from '@/shared/ui/button';
import { Container } from '@/shared/ui/container';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(50%_50%_at_50%_0%,black,transparent)]">
        <div className="absolute inset-x-0 -top-24 h-[300px] bg-[conic-gradient(at_top,_var(--tw-gradient-stops))] from-sky-200 via-indigo-200 to-rose-200 blur-3xl" />
      </div>
      <Container className="flex flex-col items-center gap-6 py-20 text-center md:py-28">
        <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-gray-600 backdrop-blur">
          FSD 학습에 딱!
        </span>
        <motion.h1
          className="max-w-3xl text-balance text-4xl font-bold tracking-tight md:text-5xl"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span aria-hidden>🚀</span> 가볍게 배우고 빠르게 만드는 기업 웹 템플릿
        </motion.h1>
        <motion.p
          className="max-w-2xl text-pretty text-gray-600"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          FSD 구조로 파일이 어디 있는지 바로 보이고, Tailwind v4로 깔끔한 UI를
          빠르게.
        </motion.p>
        <motion.div
          className="mt-2 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Button onClick={() => (window.location.href = '/about')}>
            둘러보기
          </Button>
          <Button
            variant="ghost"
            onClick={() => (window.location.href = '/faq')}
          >
            FAQ 보기
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
