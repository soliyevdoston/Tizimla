import { unstable_setRequestLocale } from 'next-intl/server';
import { Hero } from '@/components/home/Hero';
import { Stats } from '@/components/home/Stats';
import { Manifesto } from '@/components/home/Manifesto';
import { Services } from '@/components/home/Services';
import { Process } from '@/components/home/Process';
import { Projects } from '@/components/home/Projects';
import { Testimonials } from '@/components/home/Testimonials';
import { FAQ } from '@/components/home/FAQ';
import { CTA } from '@/components/home/CTA';

export default function HomePage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  return (
    <>
      <Hero />
      <Stats />
      <Manifesto />
      <Services />
      <Projects />
      <Process />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
