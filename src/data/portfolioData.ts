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
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'weapon',
    src: '/images/portfolio_1.png',
    title: 'Sci-Fi Assault Rifle',
    category: 'Weaponry & Hard Surface',
    description: 'High-precision sci-fi assault rifle designed for AAA FPS titles. Meticulously modeled with modular attachments, realistic wear, and PBR textures.',
    polyCount: '45,000 Tris',
    textureRes: '4K PBR (RMA)',
    software: 'Blender, ZBrush, Substance Painter',
    workflowImages: ['/images/portfolio_1.png', '/images/portfolio_1.png', '/images/portfolio_1.png'],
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

export function getPortfolioItemById(id: string): PortfolioItem | undefined {
  return PORTFOLIO_ITEMS.find((item) => item.id === id);
}
