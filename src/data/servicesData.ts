export interface ServiceItem {
  id: string;
  number?: string;
  titleLine1: string;
  titleLine2: string;
  fullTitle: string;
  lead?: string;
  paragraphs: string[];
  features?: string[];
  image: string;
  images?: string[];
  video?: string;
  accentColor: string;
  accentGlow: string;
  href: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: '3d-modeling-asset-production',
    number: '01',
    titleLine1: '3D MODELING',
    titleLine2: '',
    fullTitle: '3D Modeling & Asset Production',
    paragraphs: [
      'We create detailed 3D models for automotive, gaming, industrial, architectural and entertainment projects. From subdivision surfaces and precision hard-surface modeling to organic characters and complex mechanical assemblies, every asset is developed around its intended production requirements.',
    ],
    features: [
      'Sub-D Modeling',
      'Hard Surface',
      'High/Low Poly',
      'Retopology',
      'CAD & Scan Reconstruction',
    ],
    image: '/services/3d_modeling/ferrarireveal.jpg',
    images: [
      '/services/3d_modeling/ferrarireveal.jpg',
      '/services/3d_modeling/Frontal_end_wireframe.png',
      '/services/3d_modeling/Render_Wireframe.jpg',
      '/services/3d_modeling/suspension_001.jpg',
      '/services/3d_modeling/turntable.00401.png',
    ],
    accentColor: '#00d2ff',
    accentGlow: 'rgba(0, 210, 255, 0.35)',
    href: '/portfolio',
  },
  {
    id: 'uv-mapping-shading-texturing',
    number: '02',
    titleLine1: 'UV MAPPING,',
    titleLine2: 'SHADING & TEXTURING',
    fullTitle: 'UV Mapping, Shading & Texturing',
    paragraphs: [
      'Surface detail gives every digital asset its identity. We develop organized UV layouts, physically based materials and detailed textures that reproduce everything from polished automotive finishes to worn metals, fabrics, leather and industrial surfaces.',
    ],
    features: [
      'UV Unwrapping',
      'UDIMs',
      'Texture Baking',
      'PBR Materials',
      'Custom Shaders',
      'Automotive Liveries',
    ],
    image: '/services/uv_mapping/Chassis_Texture_2.png',
    images: [
      '/services/uv_mapping/Chassis_Texture_2.png',
      '/services/uv_mapping/Screenshot 2026-05-19 155656.png',
      '/services/uv_mapping/Screenshot 2026-06-17 093215.png',
      '/services/uv_mapping/Gemini_Generated_Image_fggakffggakffgga.png',
    ],
    accentColor: '#a855f7',
    accentGlow: 'rgba(168, 85, 247, 0.35)',
    href: '/portfolio',
  },
  {
    id: 'automotive-cockpit-development',
    number: '03',
    titleLine1: 'AUTOMOTIVE &',
    titleLine2: 'COCKPIT DEVELOPMENT',
    fullTitle: 'Automotive & Cockpit Development',
    paragraphs: [
      'Drawing on professional vehicle-production experience in racing simulation and game development, we create complete vehicle exteriors, cockpits and mechanical interiors. Our workflows address component accuracy, topology, material consistency and optimization for demanding real-time applications.',
    ],
    features: [
      'Vehicle Exteriors',
      'Cockpits & Gauges',
      'Mechanical Interiors',
      'Racing Simulation Specs',
      'Real-Time Optimization',
    ],
    image: '/services/automotive/cockpit.png',
    images: [
      '/services/automotive/cockpit.png',
      '/services/automotive/Dashboard.jpg',
      '/services/automotive/Frontal_View_Cockpit.png',
      '/services/automotive/Interior_elements_Diffuse-3.jpg',
      '/services/automotive/Screenshot 2026-05-18 140608.png',
      '/services/automotive/Screenshot 2026-07-16 124359.png',
      '/services/automotive/buckle_bottom.effectsResult.0046.jpg',
      '/services/automotive/interior.00350.png',
    ],
    accentColor: '#10b981',
    accentGlow: 'rgba(16, 185, 129, 0.35)',
    href: '/portfolio',
  },
  {
    id: 'game-assets-optimization',
    number: '04',
    titleLine1: 'GAME ASSETS &',
    titleLine2: 'OPTIMIZATION',
    fullTitle: 'Game Assets & Optimization',
    paragraphs: [
      'We prepare assets for integration into game engines, balancing visual fidelity with geometry, texture and memory budgets. From custom LODs and collision meshes to efficient materials and export preparation, our approach is guided by the performance requirements of the target platform.',
    ],
    features: [
      'Game-Ready Assets',
      'LODs',
      'Collision',
      'Texture Budgets',
      'Engine Integration',
      'Asset Validation',
    ],
    image: '/services/game_assets/BaseColor_Wheel.jpg',
    images: [
      '/services/game_assets/BaseColor_Wheel.jpg',
      '/services/game_assets/Caliper_wireframe_2.jpg',
      '/services/game_assets/fire_extinguisher.png',
      '/services/game_assets/gearshaft.png',
      '/services/game_assets/steering_wheel-closeup_wireframe.jpg',
      '/services/game_assets/Screenshot 2026-05-18 140608.png',
    ],
    accentColor: '#fb923c',
    accentGlow: 'rgba(251, 146, 60, 0.35)',
    href: '/portfolio',
  },
  {
    id: 'cgi-rendering-animation',
    number: '05',
    titleLine1: 'CGI, RENDERING &',
    titleLine2: 'ANIMATION',
    fullTitle: 'CGI, Rendering & Animation',
    paragraphs: [
      'We produce photorealistic visualizations and animations for automotive, product and industrial projects. Combining detailed 3D assets, realistic materials, lighting and camera work, we create presentation content for cinematics, advertising, portfolios and product launches.',
    ],
    features: [
      'Automotive CGI',
      'Product Visualization',
      'Cinematics',
      'Animation',
      'V-Ray',
      'Unreal Engine',
    ],
    image: '/services/AO.png',
    images: [
      '/services/AO.png',
    ],
    accentColor: '#ec4899',
    accentGlow: 'rgba(236, 72, 153, 0.35)',
    href: '/portfolio',
  },
  {
    id: 'ar-vr-interactive-3d-experiences',
    number: '06',
    titleLine1: 'AR/VR & INTERACTIVE',
    titleLine2: '3D EXPERIENCES',
    fullTitle: 'AR/VR & Interactive 3D Experiences',
    paragraphs: [
      'We prepare and develop interactive 3D experiences that allow users to explore vehicles, products and environments beyond static imagery. From optimized digital twins to immersive showrooms and virtual spaces, we connect detailed 3D production with real-time interaction.',
    ],
    features: [
      'AR/VR Assets',
      'Digital Twins',
      'Virtual Showrooms',
      'Interactive Environments',
      'Real-Time Visualization',
    ],
    image: '/services/AO.png',
    images: [
      '/services/AO.png',
    ],
    accentColor: '#6366f1',
    accentGlow: 'rgba(99, 102, 241, 0.35)',
    href: '/portfolio',
  },
  {
    id: 'web-development-3d-integration',
    number: '07',
    titleLine1: 'WEB DEVELOPMENT &',
    titleLine2: '3D INTEGRATION',
    fullTitle: 'Web Development & 3D Integration',
    paragraphs: [
      'We bring visual content into modern web experiences, connecting 3D assets with interactive interfaces, product presentations and browser-based applications. Our approach considers visual design, usability, loading performance and the technical requirements of displaying complex 3D content online.',
    ],
    features: [
      'Website Development',
      'UI/UX',
      'WebGL',
      '3D Viewers',
      'Product Configurators',
      'Interactive Portfolios',
    ],
    image: '/services/AO.png',
    images: [
      '/services/AO.png',
    ],
    accentColor: '#14b8a6',
    accentGlow: 'rgba(20, 184, 166, 0.35)',
    href: '/portfolio',
  },
  {
    id: 'characters-environments-world-building',
    number: '08',
    titleLine1: 'CHARACTERS, ENVIRONMENTS &',
    titleLine2: 'WORLD BUILDING',
    fullTitle: 'Characters, Environments & World Building',
    paragraphs: [
      'We support the visual production of games and interactive worlds through character art, environment modeling, modular assets and scene development. Our multidisciplinary approach connects individual assets with cohesive environments, supported by technical specifications and production documentation where required.',
    ],
    features: [
      'Characters',
      'Creatures',
      'Environment Art',
      'Modular Kits',
      'Game Maps',
      'World Building',
      'Production Documentation',
    ],
    video: '/services/characters/Characters_Envi_WorldBuilding.webm',
    image: '/services/characters/Characters_Envi_WorldBuilding.webm',
    images: [
      '/services/characters/Characters_Envi_WorldBuilding.webm',
    ],
    accentColor: '#eab308',
    accentGlow: 'rgba(234, 179, 8, 0.35)',
    href: '/portfolio',
  },
];
