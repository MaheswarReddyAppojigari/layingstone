import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import HeroSection from '@/app/components/HeroSection';
import StatsSection from '@/app/components/StatsSection';
import WhyChooseUs from '@/app/components/WhyChooseUs';
import ServicesSection from '@/app/components/ServicesSection';
import FeaturedProjects from '@/app/components/FeaturedProjects';
import ProcessSection from '@/app/components/ProcessSection';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import FaqSection from '@/app/components/FaqSection';
import CtaSection from '@/app/components/CtaSection';

export const metadata: Metadata = {
  title: 'LayingStone — Premier Sports Infrastructure Company in India',
  description: 'LayingStone delivers turnkey sports infrastructure across India — artificial turf football grounds, badminton, tennis, basketball & padel courts, cricket pitches, and athletic tracks.',
  alternates: { canonical: 'https://layingstone.in' },
  openGraph: {
    title: 'LayingStone — Premier Sports Infrastructure Company in India',
    description: 'Turnkey sports infrastructure across India — artificial turf pitches, courts, tracks, and multi-sport arenas.',
    url: 'https://layingstone.in',
    images: [{ url: '/assets/images/app_logo.png', width: 1200, height: 630 }],
  },
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <WhyChooseUs />
        <ServicesSection />
        <FeaturedProjects />
        <ProcessSection />
        <TestimonialsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}