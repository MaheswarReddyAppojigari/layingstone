export interface Project {
  id: string;
  title: string;
  location: string;
  year: number;
  category: string;
  description: string;
  image: string;
  area: string;
  duration: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'GoRally Multi-Sport Arena',
    location: 'Kudlu Gate, Bengaluru',
    year: 2024,
    category: 'Padel & Football',
    description: 'Turnkey multi-sport facility featuring FIP-certified padel courts, synthetic football turf, and floodlighting.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1e2e19795-1786451952559.png',
    area: '22,000 sq.ft',
    duration: '12 weeks',
  },
  {
    id: '2',
    title: 'Cricket Nets, JSS Public School',
    location: 'Bengaluru',
    year: 2024,
    category: 'Cricket',
    description: 'Professional artificial turf cricket practice nets with structural netting, civil sub-base, and drainage.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_19c9e1d4b-1785825366866.png',
    area: '8,500 sq.ft',
    duration: '6 weeks',
  },
  {
    id: '3',
    title: 'Badminton Court, Whitefield',
    location: 'Whitefield, Bengaluru',
    year: 2024,
    category: 'Badminton',
    description: 'BWF-compliant indoor badminton facility with high-performance sports flooring and anti-glare arena lighting.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1bb9994e1-1767703622400.png',
    area: '10,500 sq.ft',
    duration: '8 weeks',
  },
  {
    id: '4',
    title: 'Kristu Jayanti College',
    location: 'Bengaluru',
    year: 2024,
    category: 'Multipurpose',
    description: 'Multi-sport collegiate facility engineered with certified surfaces for basketball, badminton, and campus sports.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1506133c0-1786451950381.png',
    area: '18,500 sq.ft',
    duration: '10 weeks',
  },
  {
    id: '5',
    title: 'GoRally Indoor Arena',
    location: 'Aghara, Bengaluru',
    year: 2024,
    category: 'Indoor Multi-Sport',
    description: 'Indoor multi-sport complex featuring tennis, football, and pickleball surfaces built for year-round play.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_14b2b6a71-1786451953136.png',
    area: '16,000 sq.ft',
    duration: '10 weeks',
  },
  {
    id: '6',
    title: 'National Hill View School',
    location: 'RR Nagar, Bengaluru',
    year: 2023,
    category: 'Athletic & Multipurpose',
    description: 'School sports infrastructure featuring synthetic athletic track and multi-sport courts with perimeter fencing.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1501aeacc-1767952704008.png',
    area: '25,000 sq.ft',
    duration: '14 weeks',
  },
];