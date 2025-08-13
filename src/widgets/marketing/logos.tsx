import { motion } from 'framer-motion';

import { Container } from '@/shared/ui/container';

const LOGOS = ['▲', '◆', '●', '■', '★', '☁'];

export function Logos() {
  return (
    <section aria-label="고객 로고" className="bg-white/60">
      <Container>
        <div className="marquee-container py-6">
          <motion.div
            className="logos-marquee text-2xl opacity-60"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            {[...LOGOS, ...LOGOS].map((l, i) => (
              <span key={i} aria-hidden>
                {l}
              </span>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
