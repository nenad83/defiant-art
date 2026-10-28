export interface ServiceItem {
  id: string;
  number: string;
  titleLine1: string;
  titleLine2: string;
  fullTitle: string;
  lead: string;
  paragraphs: string[];
  features: string[];
  image: string;
  accentColor: string;
  accentGlow: string;
  href: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'vehicles',
    number: '01',
    titleLine1: 'AUTOMOTIVE DESIGN &',
    titleLine2: 'VISUALIZATIONS',
    fullTitle: 'Automotive Design & Visualizations',
    lead: 'From original concepts to faithful digital replicas with uncompromising precision.',
    paragraphs: [
      'We develop automotive concepts, detailed vehicle assets, and visualizations for games, configurators, cinematic productions, digital preservation, and AR/VR experiences.',
      'Our team crafts complete vehicle models—from precise bodywork, intricate carbon fiber weaves, and mechanical suspension components to authentic finishes and competition race wear. Every millimeter is engineered to production-ready specifications with clean topology and optimal polygon budgets.',
    ],
    features: [
      'Sub-D & Hard Surface Modeling',
      'Cockpit & Mechanical Interiors',
      'Unreal Engine 5 Lumen & Nanite',
      'Custom LODs & WebGL Optimization',
      'Cinematic & Real-Time Shaders',
    ],
    image: '/about/01_automotive_02.jpg',
    accentColor: '#00d2ff',
    accentGlow: 'rgba(0, 210, 255, 0.35)',
    href: '/portfolio?category=automotive-design-visualizations',
  },
  {
    id: 'games',
    number: '02',
    titleLine1: 'GAMES, WORLDS,',
    titleLine2: 'CHARACTERS & ASSETS',
    fullTitle: 'Games, Worlds, Characters & Assets',
    lead: 'Production-ready game assets, world building, and foundations for convincing pitches.',
    paragraphs: [
      'Defiant Art shapes game projects through concept art, high-to-low poly modeling, texturing, and engine integration in Unreal Engine and Unity. We bring artistic craftsmanship and technical discipline together to move projects into active production.',
      'Characters, creatures, vehicles, weapons, and modular props are produced alongside rigging and animation readiness. All assets are optimized around draw-call efficiency, memory constraints, and the target platform’s strict performance requirements.',
    ],
    features: [
      'High-to-Low Poly Baking Pipeline',
      'PBR Textures & Custom Shaders',
      'Modular Environment Kits',
      'Rigging & Animation Readiness',
      'Unity & Unreal Engine Integration',
    ],
    image: '/about/02_game_characters_01.jpg',
    accentColor: '#a855f7',
    accentGlow: 'rgba(168, 85, 247, 0.35)',
    href: '/portfolio?category=games-worlds',
  },
  {
    id: 'product',
    number: '03',
    titleLine1: 'PRODUCT, HARD SURFACE &',
    titleLine2: 'INDUSTRIAL DESIGN',
    fullTitle: 'Product, Hard Surface & Industrial Design',
    lead: 'Product visuals that communicate intricate mechanics, function, and brand identity.',
    paragraphs: [
      'We turn CAD files, industrial sketches, and engineering drawings into striking 3D representations. From consumer electronics and luxury accessories to heavy machinery, we highlight the functional elegance and craftsmanship of each product.',
      'Our work spans high-resolution studio renders, lifestyle imagery, exploded mechanical assemblies, and interactive 3D configurators. Every surface material, finish, and micro-bevel is calibrated for photorealism and marketing impact.',
    ],
    features: [
      'CAD / NURBS to Polygonal Conversion',
      'Photorealistic Studio Lighting',
      'Exploded Views & Component Breakdowns',
      'Physical 3D Print Preparation',
      'Interactive WebGL Visualizers',
    ],
    image: '/about/03_product_design_industrial_01.jpg',
    accentColor: '#10b981',
    accentGlow: 'rgba(16, 185, 129, 0.35)',
    href: '/portfolio?category=product-industrial',
  },
  {
    id: 'architecture',
    number: '04',
    titleLine1: 'ARCHITECTURE &',
    titleLine2: 'DIGITAL ENVIRONMENTS',
    fullTitle: 'Architecture & Digital Environments',
    lead: 'From blueprint to visualization to manufacturable reality and immersive spaces.',
    paragraphs: [
      'We develop architectural, interior, and exterior visualizations grounded in technical drawings, blueprints, and real-world construction standards. Practical manufacturing experience informs our dimensions, material choices, and lighting balance.',
      'From individual architectural units to sprawling real-time environments, we combine technical modeling and artistic lighting to support both presentation and production. Still imagery, cinematic walkthroughs, and interactive spaces communicate every design with clarity and atmosphere.',
    ],
    features: [
      'BIM & Architectural Blueprints',
      'Photorealistic Lighting & Atmospherics',
      'Real-Time Walkthroughs & Flythroughs',
      'Digital Twins & Spatial Computing',
      'Virtual Production Set Environments',
    ],
    image: '/about/04_arch_viz_04.jpg',
    accentColor: '#fb923c',
    accentGlow: 'rgba(251, 146, 60, 0.35)',
    href: '/portfolio?category=architecture-environments',
  },
];
