export interface TechnicalSpecs {
  modeling: string;
  texturing: string;
  rendering: string;
  optimization: string;
}

export interface CategoryFilter {
  id: string;
  label: string;
  slug: string;
  heroLead?: string;
  heroDescription?: string[];
}

export const PORTFOLIO_CATEGORIES: CategoryFilter[] = [
  { id: 'all', label: 'All Projects', slug: 'all' },
  {
    id: 'vehicles',
    label: 'Automotive Design & Visualizations',
    slug: 'automotive-design-visualizations',
    heroLead: 'From original concepts to faithful digital replicas.',
    heroDescription: [
      'We develop automotive concepts, detailed vehicle assets and visualizations for games, configurators, cinematic productions, digital preservation and AR/VR experiences.',
      'Our experience spans complete vehicle production for RaceRoom Racing Experience, game-ready vehicles for Drive Beyond Horizons, cinematic automotive assets for the Genesis Magma project and historically accurate digital twins for the Banzai Collection. This breadth of work brings a deep understanding of vehicle design, construction and materials to every project.',
      'Alongside recreating existing vehicles, we develop original concept designs—exploring proportions, surface language and exterior and interior details to transform early ideas into fully realized digital models. From precise bodywork and mechanical components to authentic finishes and subtle wear, every detail supports the vehicle’s identity and intended use.',
      'Working from sketches, CAD, scans and photographic references, we tailor each asset to its application: optimized for games and interactive configurators, detailed for cinematic visualization, prepared for AR/VR integration or faithfully reconstructed for digital preservation.',
    ],
  },
  {
    id: 'games',
    label: 'Games, Worlds, Characters & Assets',
    slug: 'games-worlds',
    heroLead: 'Game concepts, production assets and the groundwork for a convincing pitch.',
    heroDescription: [
      'Defiant Art helps shape game projects through concept art, game design, UI/UX and programming in Unreal Engine and Unity. Our studio brings these disciplines together to establish the visual direction, gameplay structure and technical foundations needed to move a project into development.',
      'Characters, creatures, vehicles, props and environments are created alongside rigging and animation, with assets prepared for engine integration and optimized around the target platform’s requirements. Support can cover individual assets or coordinated work across art, design and programming.',
      'For projects seeking funding or an audience, Defiant Art develops pitch presentations, project documentation and promotional visuals for publisher submissions and crowdfunding campaigns such as Kickstarter. Collaboration with a specialist market research company helps inform audience targeting, project positioning and campaign messaging through research and data.',
    ],
  },
  {
    id: 'product',
    label: 'Product, Hard Surface & Industrial Design',
    slug: 'product-industrial',
    heroLead: 'Product visuals that communicate detail, function and identity.',
    heroDescription: [
      'We create product visualizations, hard surface models and CGI for advertising, marketing and digital presentation. From consumer products to machinery and industrial equipment, we turn complex forms into clear, compelling imagery that highlights what makes each product distinctive.',
      'Working from existing designs, CAD files, sketches and photographic references, we develop detailed 3D models with carefully crafted materials, lighting and composition. Our work spans studio renders, lifestyle imagery, close-up detail shots and animations that reveal features, components and functionality.',
      'Whether for a product launch, e-commerce listing, campaign or interactive presentation, we tailor each visual to the brand, audience and platform. We also prepare models for 3D printing, supporting physical display and presentation.',
    ],
  },
  {
    id: 'architecture',
    label: 'Architecture & Digital Environments',
    slug: 'architecture-environments',
    heroLead: 'From blueprint to visualization to manufactured reality.',
    heroDescription: [
      'We develop architectural, interior and exterior visualizations grounded in blueprints, technical drawings and real-world construction. Our capabilities extend to the design and production of manufacturable units, connecting digital representation with an understanding of how each element is built, assembled and finished.',
      'The units shown in our visualizations are also produced. That practical experience informs our approach to dimensions, materials, detailing and assembly, ensuring the designs we present can be translated into physical form.',
      'From individual units to complete spaces, we combine design development, technical modeling and visualization to support both production and presentation. Still imagery, cinematic walkthroughs and interactive experiences communicate the finished design with clarity, accuracy and atmosphere.',
    ],
  },
];

export interface PortfolioItem {
  id: string;
  src: string;
  title: string;
  category: string;
  categorySlug: string;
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
      category: 'Automotive Design & Visualizations',
      categorySlug: 'automotive-design-visualizations',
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
      id: 'legend_car',
      folderPath: '/portfolio/legend_car',
      src: '/portfolio/legend_car/1.jpg',
      workflowImages: [
        '/portfolio/legend_car/1.jpg',
        '/portfolio/legend_car/Black_Frontal.jpg',
        '/portfolio/legend_car/black34side.jpg',
        '/portfolio/legend_car/RedBull_RightSIde.jpg',
        '/portfolio/legend_car/TrackmonstrBlack_Rear.jpg',
        '/portfolio/legend_car/trackmonstr_sand_front.jpg',
        '/portfolio/legend_car/Rear_CloseUp.jpg',
        '/portfolio/legend_car/Dashboard.jpg',
        '/portfolio/legend_car/OnlyFrame.png',
        '/portfolio/legend_car/Without Chassis.png',
        '/portfolio/legend_car/Chassis_Texture_Dense.png',
        '/portfolio/legend_car/Rear_Chequered_dense.png',
        '/portfolio/legend_car/Frontal_Clean.00000.png',
        '/portfolio/legend_car/allpartslaidout.png',
        '/portfolio/legend_car/packs.jpg',
        '/portfolio/legend_car/blender.jpg',
        '/portfolio/legend_car/Wireframe.jpg',
        '/portfolio/legend_car/wireframeright.jpg',
        '/portfolio/legend_car/Gemini_Generated_Image_fggakffggakffgga.jpg',
      ],
      title: 'Legend Car',
      category: 'Automotive Design & Visualizations',
      categorySlug: 'automotive-design-visualizations',
      description: '',
      polyCount: '',
      textureRes: '',
      software: '',
      projectOverview: '',
      production: '',
      technicalSpecs: {
        modeling: '',
        texturing: '',
        rendering: '',
        optimization: '',
      },
      result: '',
    },
    {
      id: 'bike',
      folderPath: '/portfolio/bike',
      src: '/portfolio/bike/1.png',
      workflowImages: [
        '/portfolio/bike/1.png',
        '/portfolio/bike/2.png',
        '/portfolio/bike/3.png',
        '/portfolio/bike/4.png',
        '/portfolio/bike/5.png',
        '/portfolio/bike/6.png',
        '/portfolio/bike/7.png',
        '/portfolio/bike/8.png',
        '/portfolio/bike/9.png',
      ],
      title: 'Bike',
      category: 'Product, Hard Surface & Industrial Design',
      categorySlug: 'product-industrial',
      description: '',
      polyCount: '',
      textureRes: '',
      software: '',
      projectOverview: '',
      production: '',
      technicalSpecs: {
        modeling: '',
        texturing: '',
        rendering: '',
        optimization: '',
      },
      result: '',
    },
    {
      id: 'windows',
      folderPath: '/portfolio/windows',
      src: '/portfolio/windows/Together_DA.jpg',
      workflowImages: [
        '/portfolio/windows/Together_DA.jpg',
        '/portfolio/windows/Window_03.jpg',
        '/portfolio/windows/Window_03AO.jpg',
        '/portfolio/windows/Cam1_Nimbus.png',
        '/portfolio/windows/Cam1_Nimbus_plain.png',
      ],
      title: 'Windows',
      category: 'Product, Hard Surface & Industrial Design',
      categorySlug: 'product-industrial',
      description: '',
      polyCount: '',
      textureRes: '',
      software: '',
      projectOverview: '',
      production: '',
      technicalSpecs: {
        modeling: '',
        texturing: '',
        rendering: '',
        optimization: '',
      },
      result: '',
    },
    {
      id: 'project_1',
      folderPath: '/portfolio/project_1',
      src: '/portfolio/project_1/1.png',
      workflowImages: [
        '/portfolio/project_1/1.png',
        '/portfolio/project_1/2.png',
        '/portfolio/project_1/3.png',
        '/portfolio/project_1/4.jpg',
      ],
      title: 'Project 1',
      category: 'Architecture & Digital Environments',
      categorySlug: 'architecture-environments',
      description: '',
      polyCount: '',
      textureRes: '',
      software: '',
      projectOverview: '',
      production: '',
      technicalSpecs: {
        modeling: '',
        texturing: '',
        rendering: '',
        optimization: '',
      },
      result: '',
    },
    {
      id: 'far_from_home',
      folderPath: '/portfolio/far_from_home',
      src: '/portfolio/far_from_home/Screenshot 2026-10-01 220559.png',
      workflowImages: [
        '/portfolio/far_from_home/Screenshot 2026-10-01 220559.png',
        '/portfolio/far_from_home/Screenshot 2026-10-01 220609.png',
        '/portfolio/far_from_home/Screenshot 2026-10-01 220623.png',
        '/portfolio/far_from_home/Screenshot 2026-10-01 220633.png',
        '/portfolio/far_from_home/Screenshot 2026-10-01 220642.png',
        '/portfolio/far_from_home/Screenshot 2026-10-01 220656.png',
        '/portfolio/far_from_home/Screenshot 2026-10-01 220704.png',
        '/portfolio/far_from_home/Screenshot 2026-10-01 220712.png',
        '/portfolio/far_from_home/Screenshot 2026-10-01 220719.png',
        '/portfolio/far_from_home/Screenshot 2026-10-01 220747.png',
        '/portfolio/far_from_home/Screenshot 2026-10-01 220755.png',
        '/portfolio/far_from_home/Screenshot 2026-10-01 220807.png',
        '/portfolio/far_from_home/Screenshot 2026-10-01 220815.png',
        '/portfolio/far_from_home/Screenshot 2026-10-01 220826.png',
      ],
      title: 'Far From Home',
      category: 'Games, Worlds, Characters & Assets',
      categorySlug: 'games-worlds',
      description: '',
      polyCount: '',
      textureRes: '',
      software: '',
      projectOverview: '',
      production: '',
      technicalSpecs: {
        modeling: '',
        texturing: '',
        rendering: '',
        optimization: '',
      },
      result: '',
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

  const projectOverview = item.projectOverview !== undefined ? item.projectOverview : (item.description || '');

  const production = item.production !== undefined
    ? item.production
    : 'Designed and developed following modern AAA studio production standards. Built through multi-pass high-poly sculpting, low-poly retopology optimization, UV unwrapping, and realistic PBR material baking.';

  const technicalSpecs: TechnicalSpecs = item.technicalSpecs || {
    modeling: 'Subdivision surface modeling with clean quads, crisp edge loops, and accurate hard-surface form language.',
    texturing: 'Physically based rendering (PBR) metallic-roughness workflow with custom surface micro-detail and decal maps.',
    rendering: 'Optimized real-time engine shading with dynamic lighting, reflections, and camera post-processing.',
    optimization: 'Engine-ready topology with balanced polygon density, efficient UV atlas packing, and LOD hierarchy support.',
  };

  const result = item.result !== undefined
    ? item.result
    : 'AAA quality production asset fully prepared for real-time rendering, interactive simulation, or cinematic presentation.';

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

export function getCategoryBySlug(slug: string): CategoryFilter | undefined {
  const s = slug.toLowerCase();
  if (
    s === 'vehicles' ||
    s === 'vehicles-hard-surface' ||
    s === 'automotive-design-visualizations' ||
    s === 'automotive-design' ||
    s === 'automotive'
  ) {
    return PORTFOLIO_CATEGORIES.find((c) => c.id === 'vehicles');
  }
  return PORTFOLIO_CATEGORIES.find(
    (c) => c.slug.toLowerCase() === s || c.id.toLowerCase() === s
  );
}
