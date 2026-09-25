export interface TechnicalSpecs {
  modeling: string;
  texturing: string;
  rendering: string;
  optimization: string;
}

export interface PortfolioItem {
  id: string;
  src: string;
  title: string;
  category: string;
  description: string;
  polyCount: string;
  textureRes: string;
  software: string;
  workflowImages: string[];
  folderPath?: string;
  imageCount?: number;
  projectOverview: string;
  production: string;
  technicalSpecs: TechnicalSpecs;
  result: string;
}

const rawItems: (Omit<PortfolioItem, 'src' | 'workflowImages' | 'projectOverview' | 'production' | 'technicalSpecs' | 'result'> & {
  src?: string;
  workflowImages?: string[];
  projectOverview?: string;
  production?: string;
  technicalSpecs?: TechnicalSpecs;
  result?: string;
})[] = [
    {
      id: 'porsche',
      folderPath: '/portfolio/porsche_962c',
      imageCount: 10,
      title: 'Porsche 962C',
      category: 'Vehicles & Automotive',
      description: 'High-precision 3D model of the legendary Porsche 962C endurance race car, engineered to AAA game standards with intricate hard-surface topology, carbon fiber monocoque, realistic PBR shaders, and full cockpit detail.',
      polyCount: '120,000 Tris',
      textureRes: '8K PBR Maps',
      software: 'Blender, ZBrush, Substance Painter, Unreal Engine 5',
      projectOverview: 'A highly accurate digital recreation of the Porsche 962C Takefuji, developed for the Banzai Collection from raw 3D scan data and extensive on-site photographic references. The project focused on preserving the authenticity of the original race car, from its construction and mechanical components to its materials, surface condition, welds, fasteners, and accumulated signs of competition use.',
      production: 'The production began with the processing and interpretation of raw STL scan data covering the chassis, engine, and interior. The scanned geometry was rebuilt and refined into production-ready assets while maintaining the proportions and details captured from the original vehicle.A total of 184 high-resolution on-site photographs were used as reference throughout the process, allowing the model and materials to accurately reproduce the vehicles construction, surface characteristics, race wear, and historical details. The complete asset was produced within a 30-day production schedule, from scan processing and retopology through modeling, texturing, optimization, and final presentation.',
      technicalSpecs: {
        modeling: 'Autodesk Maya · Sub-D · High-to-Low Poly Workflow',
        texturing: 'Substance 3D Painter · Physically Based Metallic/Roughness Workflow',
        rendering: 'Unreal Engine 5 · Lumen · Path Tracing · V-Ray',
        optimization: 'Custom LODs · WebGL · Interactive Showroom Deployment',
      },
      result: 'The final asset combines historical accuracy and high-fidelity surface treatment with the optimization required for real-time and interactive applications. The Porsche 962C was prepared for both high-quality visualization and real-time deployment, allowing the same digital asset to serve as a detailed visual representation of the original vehicle while remaining suitable for interactive digital experiences.',
    },
    {
      id: 'armor',
      src: '/images/portfolio_2.png',
      title: 'Medieval Knight Armor',
      category: 'Character & Gear',
      description: 'Full-body plate armor featuring intricate engravings, cloth dynamics, and realistic metal patina engineered for real-time engine rendering.',
      polyCount: '62,000 Tris',
      textureRes: '4K PBR',
      software: 'ZBrush, Marvelous Designer, Substance Painter',
      workflowImages: ['/images/portfolio_2.png', '/images/portfolio_2.png', '/images/portfolio_2.png'],
    },
    {
      id: 'mech',
      src: '/images/portfolio_3.png',
      title: 'Combat Mech Warrior',
      category: 'Hard Surface & Robotics',
      description: 'Heavy tactical combat mech with articulated mechanical joints, hydraulic lines, and weathered armor plating built for high-action environments.',
      polyCount: '95,000 Tris',
      textureRes: '8K PBR Maps',
      software: '3ds Max, ZBrush, Substance Painter',
      workflowImages: ['/images/portfolio_3.png', '/images/portfolio_3.png', '/images/portfolio_3.png'],
    },
    {
      id: 'spellbook',
      src: '/images/portfolio_4.png',
      title: 'Ancient Spell Book',
      category: 'Props & Environment',
      description: 'Mystical ancient grimoire featuring hand-crafted leather binding, metallic corner ornamentation, and aged parchment pages.',
      polyCount: '12,500 Tris',
      textureRes: '2K PBR',
      software: 'Blender, ZBrush, Substance Painter',
      workflowImages: ['/images/portfolio_4.png', '/images/portfolio_4.png', '/images/portfolio_4.png'],
    },
    {
      id: 'vehicle',
      src: '/images/portfolio_5.png',
      title: 'Cyberpunk Motorcycle',
      category: 'Vehicles & Automotive',
      description: 'Futuristic neon cyberpunk motorcycle with realistic suspension geometry, custom tire treads, and illuminated glowing accents.',
      polyCount: '78,000 Tris',
      textureRes: '4K PBR',
      software: 'Blender, Substance Painter, Unreal Engine 5',
      workflowImages: ['/images/portfolio_5.png', '/images/portfolio_5.png', '/images/portfolio_5.png'],
    },
    {
      id: 'creature',
      src: '/images/portfolio_6.png',
      title: 'Alien Bio-Creature',
      category: 'Creature Design',
      description: 'Organic alien bio-creature asset sculpted with intricate epidermal detail, subsurface scattering shaders, and game-ready rigging.',
      polyCount: '54,000 Tris',
      textureRes: '4K PBR SSS',
      software: 'ZBrush, Maya, Substance Painter',
      workflowImages: ['/images/portfolio_6.png', '/images/portfolio_6.png', '/images/portfolio_6.png'],
    },
    {
      id: 'dragon',
      src: '/images/portfolio_7.png',
      title: 'Dragon Head Bust',
      category: 'Creature & Sculpting',
      description: 'Fantasy dragon head bust with detailed scale texturing, horned crest, and realistic specular eye shading.',
      polyCount: '38,000 Tris',
      textureRes: '4K PBR',
      software: 'ZBrush, Substance Painter',
      workflowImages: ['/images/portfolio_7.png', '/images/portfolio_7.png', '/images/portfolio_7.png'],
    },
    {
      id: 'treasure',
      src: '/images/portfolio_8.png',
      title: 'Ornate Treasure Chest',
      category: 'Props & Environment',
      description: 'Stylized pirate treasure chest with wrought iron banding, glowing gem inlay, and modular lid animation state.',
      polyCount: '18,000 Tris',
      textureRes: '2K PBR',
      software: 'Blender, Substance Painter',
      workflowImages: ['/images/portfolio_8.png', '/images/portfolio_8.png', '/images/portfolio_8.png'],
    },
    {
      id: 'staff',
      src: '/images/portfolio_9.png',
      title: 'Crystal Mage Staff',
      category: 'Weapons & Magic',
      description: 'Enchanted mage staff featuring a floating crystal core, wrapped leather grip, and emissive rune channels.',
      polyCount: '22,000 Tris',
      textureRes: '2K PBR Emissive',
      software: 'ZBrush, Blender, Substance Painter',
      workflowImages: ['/images/portfolio_9.png', '/images/portfolio_9.png', '/images/portfolio_9.png'],
    },
    {
      id: 'airship',
      src: '/images/portfolio_10.png',
      title: 'Steampunk Airship',
      category: 'Vehicles & Concept',
      description: 'Intricate steampunk airship featuring brass propellers, balloon rigging, and wood plank deck construction.',
      polyCount: '88,000 Tris',
      textureRes: '4K PBR',
      software: '3ds Max, Substance Painter, Marmoset',
      workflowImages: ['/images/portfolio_10.png', '/images/portfolio_10.png', '/images/portfolio_10.png'],
    },
    {
      id: 'shield',
      src: '/images/portfolio_11.png',
      title: 'Runic War Shield',
      category: 'Weapons & Equipment',
      description: 'Heavy nord-inspired war shield with battle damage, forged steel boss, and painted runic insignia.',
      polyCount: '14,000 Tris',
      textureRes: '2K PBR',
      software: 'ZBrush, Substance Painter',
      workflowImages: ['/images/portfolio_11.png', '/images/portfolio_11.png', '/images/portfolio_11.png'],
    },
    {
      id: 'helmet',
      src: '/images/portfolio_12.png',
      title: 'Sci-Fi Space Helmet',
      category: 'Gear & Hard Surface',
      description: 'Tactical astronaut helmet with gold-coated reflective visor, life support hoses, and HUD decal graphics.',
      polyCount: '32,000 Tris',
      textureRes: '4K PBR',
      software: 'Blender, ZBrush, Substance Painter',
      workflowImages: ['/images/portfolio_12.png', '/images/portfolio_12.png', '/images/portfolio_12.png'],
    },
  ];

export const PORTFOLIO_ITEMS: PortfolioItem[] = rawItems.map((item) => {
  const folder = item.folderPath;
  const count = item.imageCount || 0;

  // 1.webp is always the thumbnail image
  const src = item.src || (folder ? `${folder}/1.webp` : '');

  const workflowImages =
    item.workflowImages && item.workflowImages.length > 0
      ? item.workflowImages
      : folder && count > 0
        ? Array.from({ length: count }, (_, i) => `${folder}/${i + 1}.webp`)
        : [src];

  const projectOverview = item.projectOverview || item.description;

  const production = item.production || 'Designed and developed following modern AAA studio production standards. Built through multi-pass high-poly sculpting, low-poly retopology optimization, UV unwrapping, and realistic PBR material baking.';

  const technicalSpecs: TechnicalSpecs = item.technicalSpecs || {
    modeling: 'Subdivision surface modeling with clean quads, crisp edge loops, and accurate hard-surface form language.',
    texturing: 'Physically based rendering (PBR) metallic-roughness workflow with custom surface micro-detail and decal maps.',
    rendering: 'Optimized real-time engine shading with dynamic lighting, reflections, and camera post-processing.',
    optimization: 'Engine-ready topology with balanced polygon density, efficient UV atlas packing, and LOD hierarchy support.',
  };

  const result = item.result || 'AAA quality production asset fully prepared for real-time rendering, interactive simulation, or cinematic presentation.';

  return {
    ...item,
    src,
    workflowImages,
    projectOverview,
    production,
    technicalSpecs,
    result,
  };
});

export function getPortfolioItemById(id: string): PortfolioItem | undefined {
  const target = id.toLowerCase();
  return PORTFOLIO_ITEMS.find(
    (item) =>
      item.id.toLowerCase() === target ||
      (item.folderPath && item.folderPath.endsWith(`/${target}`)) ||
      (item.id === 'porsche' && (target === 'porsche_962c' || target === 'weapon'))
  );
}


