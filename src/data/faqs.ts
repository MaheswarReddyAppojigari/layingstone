export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export const homeFaqs: FAQ[] = [
  {
    id: '1',
    question: 'What types of sports facilities does LayingStone build?',
    answer: 'We build turnkey sports infrastructure across 11 disciplines — Badminton, Football, Tennis, Pickleball, Basketball, Squash, Athletic Tracks, Cricket Grounds & Nets, Padel Courts, Skating Rinks, and Multipurpose Courts.',
    category: 'general',
  },
  {
    id: '2',
    question: 'What regions do you serve across India?',
    answer: 'Headquartered in Bengaluru, LayingStone executes turnkey sports infrastructure projects across Bengaluru, Karnataka, and major cities across South India and nationwide for schools, academies, clubs, and developers.',
    category: 'general',
  },
  {
    id: '3',
    question: 'How long does it take to build a sports court or turf ground?',
    answer: 'Surface-only installations on a ready base take 2–4 weeks. Complete turnkey projects including civil foundation, drainage, surfacing, fencing, and LED floodlighting typically take 6–12 weeks depending on sport type and site size.',
    category: 'timeline',
  },
  {
    id: '4',
    question: 'Do you provide warranties on sports surfaces and civil works?',
    answer: 'Yes. Depending on the surface system, our artificial turf systems carry 5–8 year manufacturer-backed warranties, PP interlocking tiles offer an 8–10 year usage life, and all civil and installation works come with written warranty and after-sales maintenance support.',
    category: 'warranty',
  },
  {
    id: '5',
    question: 'Are your courts built to international sports standards?',
    answer: 'Yes. Our designs follow BWF, ITF, FIBA, FIP, USA Pickleball, World Athletics, and FIFA Quality guidelines, with LABOSPORT and FIBA-certified surface options and IS-code compliant civil engineering.',
    category: 'standards',
  },
];