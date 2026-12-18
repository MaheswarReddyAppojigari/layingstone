export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
  avatar: string;
  project: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Karthik Reddy',
    role: 'Sports Club Founder',
    location: 'Bengaluru, Karnataka',
    quote: 'LayingStone delivered our padel and football turf facility with remarkable precision. The civil drainage and turf quality perform flawlessly even during heavy monsoons.',
    rating: 5,
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_12676403e-1772214987231.png',
    project: 'Multi-Sport Turf & Padel Arena, Kudlu Gate',
  },
  {
    id: '2',
    name: 'Priya Krishnamurthy',
    role: 'School Administrator',
    location: 'Bengaluru, Karnataka',
    quote: 'Our school multipurpose court and cricket practice nets were handed over ahead of schedule. The team handled everything from sub-base civil work to line markings and fencing.',
    rating: 5,
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_1034635dd-1786087846581.png',
    project: 'Multipurpose & Cricket Nets, RR Nagar',
  },
  {
    id: '3',
    name: 'Suresh Menon',
    role: 'Academy Director',
    location: 'Bengaluru, Karnataka',
    quote: 'The BWF-compliant indoor badminton courts built by LayingStone offer outstanding shock absorption and grip. Our players noticed the surface quality immediately.',
    rating: 5,
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_16a0ce76c-1784478195665.png',
    project: 'Indoor Badminton Facility, Whitefield',
  },
  {
    id: '4',
    name: 'Anitha Ramachandran',
    role: 'Community Association President',
    location: 'Bengaluru, Karnataka',
    quote: 'From 3D layout planning to floodlighting and PP interlocking court installation, LayingStone gave us complete transparency and a durable multi-sport court for our residents.',
    rating: 5,
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_19d341149-1786087846674.png',
    project: 'Community Multipurpose Court, Doddaballapura',
  },
];