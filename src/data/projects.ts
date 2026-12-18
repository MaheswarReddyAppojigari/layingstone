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
    image: '/assets/images/portfolio/gorally-kudlu.png',
    area: '22,000 sq.ft',
    duration: '12 weeks',
  },
  {
    id: '2',
    title: 'Cricket Nets, JSS Public School',
    location: 'HSR Layout, Bengaluru',
    year: 2024,
    category: 'Cricket',
    description: 'Professional artificial turf cricket practice nets with structural netting, civil sub-base, and drainage.',
    image: '/assets/images/portfolio/jss-public-school-hsr.png',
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
    image: '/assets/images/portfolio/badminton-court-whitefield.jpg',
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
    image: '/assets/images/portfolio/kjc-college.png',
    area: '18,500 sq.ft',
    duration: '10 weeks',
  },
  {
    id: '5',
    title: 'GoRally Pickleball Arena',
    location: 'Agara, Bengaluru',
    year: 2024,
    category: 'Pickleball',
    description: 'Indoor multi-sport complex featuring USA Pickleball-compliant courts and all-weather playing surfaces.',
    image: '/assets/images/portfolio/gorally-agara-pickleball.png',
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
    image: '/assets/images/portfolio/nhv-unit-1.png',
    area: '25,000 sq.ft',
    duration: '14 weeks',
  },
];