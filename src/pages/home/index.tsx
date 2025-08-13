import { CTA } from '@/widgets/marketing/cta';
import { Features } from '@/widgets/marketing/features';
import { Hero } from '@/widgets/marketing/hero';
import { Logos } from '@/widgets/marketing/logos';
import { Metrics } from '@/widgets/marketing/metrics';
import { Testimonials } from '@/widgets/marketing/testimonials';

export function HomePage() {
  return (
    <div className="space-y-16">
      <Hero />
      <Logos />
      <Features />
      <Metrics />
      <Testimonials />
      <CTA />
    </div>
  );
}
