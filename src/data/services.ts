export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  image: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: 'football-turf',
    title: 'Artificial Turf Grounds',
    description: 'FIFA-standard artificial turf football pitches and cricket grounds engineered for all-weather play.',
    icon: 'TrophyIcon',
    href: '/sport-infra/football',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1c4ddab9a-1772959252686.png',
    features: ['Football Turf Grounds', 'Cricket Practice Nets', 'Drainage & Floodlighting'],
  },
  {
    id: 'badminton-squash',
    title: 'Indoor Court Facilities',
    description: 'BWF-compliant badminton halls and WSF-standard squash courts with maple wood, PVC, or PP surfaces.',
    icon: 'TrophyIcon',
    href: '/sport-infra/badminton',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1c0c41ec9-1772226714692.png',
    features: ['BWF Badminton Courts', 'WSF Squash Courts', 'Maple, PVC & PP Flooring'],
  },
  {
    id: 'tennis-pickleball',
    title: 'Tennis & Pickleball Courts',
    description: 'ITF-compliant tennis courts and USA Pickleball courts with 5-layer and 8-layer cushion acrylic systems.',
    icon: 'TrophyIcon',
    href: '/sport-infra/tennis',
    image: 'https://images.unsplash.com/photo-1659427948877-526b77c74732',
    features: ['8-Layer Cushion Acrylic', 'USA Pickleball Standard', 'Fencing & LED Lighting'],
  },
  {
    id: 'basketball-multipurpose',
    title: 'Basketball & Multipurpose',
    description: 'FIBA-standard basketball courts and versatile multi-sport arenas for schools, clubs, and communities.',
    icon: 'TrophyIcon',
    href: '/sport-infra/basketball',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_10698159f-1772635949918.png',
    features: ['FIBA Basketball Courts', 'Multi-Sport Markings', 'Certified PP Interlocking Tiles'],
  },
  {
    id: 'padel-courts',
    title: 'FIP-Certified Padel Courts',
    description: 'Turnkey Full Panoramic, Panoramic, and Standard padel courts with 12mm toughened glass and 13mm turf.',
    icon: 'TrophyIcon',
    href: '/sport-infra/padel',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_18802a80d-1776552673942.png',
    features: ['Full Panoramic & Standard', '12mm Toughened Glass', '13mm 8,800 Dtex Turf'],
  },
  {
    id: 'athletic-skating',
    title: 'Athletic Tracks & Skating',
    description: 'World Athletics-standard synthetic PU running tracks and smooth PP-tiled indoor/outdoor skating rinks.',
    icon: 'TrophyIcon',
    href: '/sport-infra/athletic-track',
    image: 'https://images.unsplash.com/photo-1534185372994-55f9e64235c4',
    features: ['PU Synthetic Running Tracks', 'Indoor & Outdoor Skating Rinks', 'Precision Civil Sub-Base'],
  },
];