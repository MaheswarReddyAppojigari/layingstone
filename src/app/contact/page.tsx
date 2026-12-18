import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import ContactHero from './components/ContactHero';
import ContactMain from './components/ContactMain';

export const metadata: Metadata = {
  title: 'Contact Us | LayingStone Sports Infra',
  description: 'Get in touch with LayingStone Sports Infra for a free consultation on courts, artificial turf grounds, athletic tracks, and turnkey sports facilities.',
  alternates: { canonical: 'https://layingstone.in/contact' },
  openGraph: {
    title: 'Contact LayingStone — Free Sports Infrastructure Consultation',
    description: 'Reach our sports infrastructure team for turnkey courts, turf pitches, athletic tracks, and multi-sport arenas across India.',
    url: 'https://layingstone.in/contact',
    images: [{ url: '/assets/images/app_logo.png', width: 1200, height: 630 }],
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <ContactHero />
        <ContactMain />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}