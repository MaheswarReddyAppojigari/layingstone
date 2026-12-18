'use client';

import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const reasons = [
  {
    icon: 'AcademicCapIcon',
    title: 'Sports Infra Specialists',
    desc: 'Specialized civil and sports engineering teams ensuring precision sub-base preparation, drainage, and surface execution.',
  },
  {
    icon: 'UserGroupIcon',
    title: '2D & 3D Facility Design',
    desc: 'Our in-house design team creates 2D/3D court layouts, floodlighting plans, and multi-sport designs tailored to your site.',
  },
  {
    icon: 'CubeIcon',
    title: 'Certified Sports Surfaces',
    desc: 'We partner with global leaders — CCGrass, Bellinturf, Pacecourt, KDF, Unica, and FIBA/ITF-certified PP tile systems.',
  },
  {
    icon: 'BanknotesIcon',
    title: 'Transparent Turnkey Pricing',
    desc: 'Clear itemized estimates covering civil base works, surfacing, fencing, and lighting with zero hidden charges.',
  },
  {
    icon: 'ShieldCheckIcon',
    title: 'International Standards',
    desc: 'ISO 9001, 14001 & 45001 certified execution built to BWF, ITF, FIBA, FIP, World Athletics, and FIFA guidelines.',
  },
  {
    icon: 'ClockIcon',
    title: 'On-Time Delivery & Care',
    desc: '98% of our courts and turfs are delivered on schedule, backed by surface warranties up to 8 years and maintenance support.',
  },
];

export default function WhyChooseUs() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="section-pad bg-background"
      aria-labelledby="why-heading"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto container-pad">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="accent-line mx-auto mb-4" />
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
            About LayingStone Sports Infra
          </p>
          <h2 id="why-heading" className="text-section-title font-bold text-foreground">
            Built for Performance, Engineered to Last
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            LayingStone is a dedicated sports infrastructure company delivering turnkey courts,
            artificial turf grounds, and multi-sport arenas with precision and reliability.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, i) => (
            <div
              key={item.title}
              className={`bg-card rounded-2xl p-7 card-shadow hover-lift card-shadow-hover transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                <Icon name={item.icon as any} size={24} className="text-accent" />
              </div>
              <h3 className="font-bold text-foreground text-lg mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
