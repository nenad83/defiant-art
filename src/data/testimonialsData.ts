export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  project: string;
  quote: string;
  rating: number;
  verified: boolean;
  source: 'Upwork' | 'Studio Client' | 'Direct Partner';
  accentColor?: string;
  initials?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'apex-studios',
    author: 'Marcus Vance',
    role: 'Art Director',
    company: 'Apex Studios',
    project: 'Next-Gen Automotive Showcase',
    quote:
      'Defiant Art brought an obsessive level of detail to our hero vehicle assets. Topology was immaculately clean, shaders were dialed in on first pass, and they seamlessly met our tight Unreal Engine 5 production timeline. Simply world-class craft.',
    rating: 5,
    verified: true,
    source: 'Studio Client',
    accentColor: '#00d2ff',
    initials: 'MV',
  },
  {
    id: 'nexus-interactive',
    author: 'Elena Rostova',
    role: 'Lead Technical Artist',
    company: 'Nexus Interactive',
    project: 'Sci-Fi Hard Surface & Environment Pack',
    quote:
      'Finding an outsourcing team that actually understands poly budgets, draw calls, and PBR accuracy is rare. Defiant Art delivered production-ready assets that needed zero rework. Their technical discipline is unmatched.',
    rating: 5,
    verified: true,
    source: 'Upwork',
    accentColor: '#a855f7',
    initials: 'ER',
  },
  {
    id: 'titan-engine',
    author: 'David Chen',
    role: 'Creative Director',
    company: 'Titan Engine',
    project: 'Industrial Machinery & Digital Twin',
    quote:
      'From CAD references to photorealistic real-time renders, the transition was flawless. Communication was transparent every step of the way with clear milestone updates. They have become our go-to external art team.',
    rating: 5,
    verified: true,
    source: 'Direct Partner',
    accentColor: '#10b981',
    initials: 'DC',
  },
];
