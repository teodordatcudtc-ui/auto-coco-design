import Hero from '@/components/home/Hero';
import ServicesPreview from '@/components/home/ServicesPreview';
import AboutPreview from '@/components/home/AboutPreview';
import WhyChoose from '@/components/home/WhyChoose';
import Testimonials from '@/components/home/Testimonials';
import NewsPreview from '@/components/home/NewsPreview';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <AboutPreview />
      <WhyChoose />
      <Testimonials />
      <NewsPreview />
    </>
  );
}
