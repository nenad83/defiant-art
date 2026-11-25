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
    video: '/services/cgi/Cgianimation.mp4',
    image: '/services/cgi/Cgianimation.mp4',
    images: [
      '/services/cgi/Cgianimation.mp4',
    ],
    accentColor: '#ec4899',
    accentGlow: 'rgba(236, 72, 153, 0.35)',
    href: '/portfolio',
  },
  {
    id: 'cad-optimization-3d-printing-preparation',
    number: '06',
    titleLine1: 'CAD OPTIMIZATION &',
    titleLine2: '3D PRINTING PREPARATION',
    fullTitle: 'CAD Optimization & 3D Printing Preparation',
    paragraphs: [
      'We transform complex CAD geometry, raw 3D scans and existing digital models into optimized, print-ready assets. From geometry reconstruction and mesh repair to wall thickness adjustments and watertight mesh validation, we prepare files for physical prototyping, additive manufacturing and 3D printing.',
    ],
    features: [
      'CAD Optimization',
      '3D Scan Cleanup',
      'Geometry Reconstruction',
      'Mesh Repair',
      '3D Printing Preparation',
      'STL & STEP Conversion',
      'Watertight Mesh Validation',
    ],
    video: '/services/cad/3Dscan.mp4',
    image: '/services/cad/3Dscan.mp4',
    images: [
      '/services/cad/3Dscan.mp4',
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
    id: 'game-level-design-environments-world-building',
    number: '08',
    titleLine1: 'GAME LEVEL DESIGN, ENVIRONMENTS &',
    titleLine2: 'WORLD BUILDING',
    fullTitle: 'Game Level Design, Environments & World Building',
    paragraphs: [
      'We develop immersive game environments through level design, environment modeling, modular asset creation and scene development. Our approach combines visual storytelling, spatial composition and gameplay-oriented design to create cohesive worlds that balance artistic quality with technical performance.',
    ],
    features: [
      'Game Level Design',
      'Environment Art',
      'Modular Kits',
      'Level Blockouts',
      'Game Maps',
      'World Building',
      'Set Dressing',
      'Production Documentation',
    ],
    video: '/services/characters/Environments_World_Building_Video.webm',
    image: '/services/characters/Environments_World_Building_Video.webm',
    images: [
      '/services/characters/Environments_World_Building_Video.webm',
    ],
    accentColor: '#eab308',
    accentGlow: 'rgba(234, 179, 8, 0.35)',
    href: '/portfolio',
  },
];
