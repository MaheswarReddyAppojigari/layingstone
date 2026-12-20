import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

const footerLinks = {
  services: [
    { label: 'Sports Infra', href: '/sport-infra' },
  ],
  company: [
    { label: 'About Us', href: '/#about' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Careers', href: '/#careers' },
    { label: 'Contact', href: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms & Conditions', href: '#' },
    { label: 'Sitemap', href: '/sitemap.xml' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#1F3A5F] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <AppLogo size={44} />
              <span className="font-bold text-xl tracking-tight text-white">LayingStone</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Specialized sports infrastructure company delivering world-class courts, artificial turf grounds, athletic tracks, and turnkey arenas across India.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Follow on Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#1F3A5F] flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Follow on LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#1F3A5F] flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Services</h3>
            <ul className="space-y-2.5">
              {footerLinks?.services?.map((link) => (
                <li key={link?.label}>
                  <Link href={link?.href} className="text-white/60 hover:text-[#D4AF37] text-sm transition-colors">
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Company</h3>
            <ul className="space-y-2.5">
              {footerLinks?.company?.map((link) => (
                <li key={link?.label}>
                  <Link href={link?.href} className="text-white/60 hover:text-[#D4AF37] text-sm transition-colors">
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex gap-2">
                <span className="text-[#D4AF37] mt-0.5">📍</span>
                <span>Workhub,Doddanakundi Industrail Area,Graphite India Main Rd,WhiteField,KEB Colony,Industrail Area,Mahadevapura,Bengaluru,Karnataka 560048</span>
              </li>
              <li>
                <a href="tel:+918123069600" className="flex gap-2 hover:text-[#D4AF37] transition-colors">
                  <span className="text-[#D4AF37]">📞</span>
                  <span>+91 81230 69600</span>
                </a>
              </li>
              <li>
                <a href="tel:+919908087517" className="flex gap-2 hover:text-[#D4AF37] transition-colors">
                  <span className="text-[#D4AF37]">📞</span>
                  <span>+91 99080 87517</span>
                </a>
              </li>
              <li>
                <a href="tel:+919701918951" className="flex gap-2 hover:text-[#D4AF37] transition-colors">
                  <span className="text-[#D4AF37]">📞</span>
                  <span>+91 97019 18951 </span>
                </a>
              </li>
              <li>
                <a href="mailto:info@layingstone.in" className="flex gap-2 hover:text-[#D4AF37] transition-colors">
                  <span className="text-[#D4AF37]">✉️</span>
                  <span>info@layingstone.in</span>
                </a>
              </li>
              <li className="flex gap-2">
                <span className="text-[#D4AF37]">🕐</span>
                <span>Mon–Sat: 9AM – 7PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-sm text-white/40">
          <p>© 2026 LayingStone. All rights reserved.</p>
          <div className="flex gap-6">
            {footerLinks?.legal?.map((link) => (
              <Link key={link?.label} href={link?.href} className="hover:text-[#D4AF37] transition-colors">
                {link?.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}