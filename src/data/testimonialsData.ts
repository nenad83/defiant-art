export interface Testimonial {
  id: string;
  author: string;
  role?: string;
  company?: string;
  project?: string;
  quote: string;
  rating: number;
  verified: boolean;
  source: 'Upwork';
  accentColor?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'ben-sack',
    author: 'Ben Sack',
    role: 'Client',
    company: 'Upwork',
    project: 'Photogrammetry 3D House Model (188 Photos)',
    quote:
      'Did an excellent job creating a detailed 3D model of my house from photogrammetry images. Despite the challenging nature of modeling the backyard area from limited reference photos.\n\nThe communication throughout the project was excellent, kept me updated on progress and delivered all files organized and on time via Google Drive. The quality of the work exceeded my expectations and I appreciate how well he was able to interpret and model complex architectural features with the materials provided.\n\nProfessional, skilled, and a pleasure to work with.',
    rating: 5,
    verified: true,
    source: 'Upwork',
    accentColor: '#00d2ff',
  },
  {
    id: 'omnia-architectural',
    author: 'Ethan Demir',
    role: 'Managing Partner',
    company: 'OMNIA Architectural Inc.',
    project: '3D Modeling & Photorealistic Rendering',
    quote:
      'Delivered several 3D modeling and photorealistic rendering projects for us, and the work was consistently excellent.\n\nFast, detail oriented and easy to work with.',
    rating: 5,
    verified: true,
    source: 'Upwork',
    accentColor: '#a855f7',
  },
  {
    id: 'ovrlay',
    author: 'Florian Batline-Staber',
    role: 'Co-Founder Obspheria.ai & Managing Director',
    company: 'OVRLAY',
    project: 'Vehicle Digital Twins Production',
    quote:
      'Supported us with great passion and precision in the creation of digital twins vehicles.\n\nStands out for professional communication, reliability, and high level of expertise in 3D modeling and texturing.',
    rating: 5,
    verified: true,
    source: 'Upwork',
    accentColor: '#10b981',
  },
  {
    id: 'radic8-inbair',
    author: 'Richard Greenwood',
    role: 'Co-Founder',
    company: 'Radic8 INBair Group',
    project: '3D Product Design & Visualization',
    quote: 'Pleasure to work with! Highly recommended!',
    rating: 5,
    verified: true,
    source: 'Upwork',
    accentColor: '#f59e0b',
  },
  {
    id: 'stephen-shooster',
    author: 'Stephen Shooster',
    role: 'Fashion Designer / Fine Artist / Technologist',
    company: 'Upwork',
    project: 'Creative 3D Concept Design',
    quote:
      'Has both enthusiasm and skill to build anything within a 3D space.',
    rating: 5,
    verified: true,
    source: 'Upwork',
    accentColor: '#ec4899',
  },
  {
    id: 'rendezverse',
    author: 'Ozana Nemchanin',
    role: 'Project Manager & Head of VR Design',
    company: 'RendezVerse',
    project: 'VR Design & Digital Twin Projects',
    quote:
      'I had the pleasure of working with Dushko on Rendezverse projects. He is talented modeler and a team player, and he is willing to learn new techniques and skills.\n\nHe is also warm and a friendly person who approaches his work with patience and care. Dushko will be a great asset to any team and I have no doubt that he will continue to rise in his career.',
    rating: 5,
    verified: true,
    source: 'Upwork',
    accentColor: '#6366f1',
  },
];
