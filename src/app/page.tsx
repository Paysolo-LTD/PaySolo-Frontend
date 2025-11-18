import { MainLayout } from '@/components/layout/main-layout';
import { Hero } from '@/components/sections/hero';
import { Testimonials } from '@/components/sections/testimonials';
import { VIban } from '@/components/sections/viban';

export default function HomePage() {
  return (
    <MainLayout>
      <Hero />
      <Testimonials />
      <VIban />
    </MainLayout>
  );
}