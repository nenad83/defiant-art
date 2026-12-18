export interface TechnicalSpecs {
  modeling?: string;
  modelingTitle?: string;
  uvMapping?: string;
  uvMappingTitle?: string;
  texturing?: string;
  texturingTitle?: string;
  rendering?: string;
  renderingTitle?: string;
  production?: string;
  productionTitle?: string;
  optimization?: string;
  optimizationTitle?: string;
  livery?: string;
  liveryTitle?: string;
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
  shortTitle?: string;
  subtitle?: string;
  productionTitle?: string;
  category: string;
  categorySlug: string;
  categorySlugs?: string[];
  description: string;
  polyCount: string;
  textureRes: string;
  software: string;
  workflowImages: string[];
  folderPath?: string;
  imageCount?: number;
  projectOverview: string;
  production: string;
  projectScopeTitle?: string;
  projectScope?: string[];
  technicalSpecs: TechnicalSpecs;
  resultTitle?: string;
  result: string;
}

const rawItems: (Omit<PortfolioItem, 'src' | 'workflowImages' | 'projectOverview' | 'production' | 'technicalSpecs' | 'result'> & {
  src?: string;
  workflowImages?: string[];
  projectOverview?: string;
  production?: string;
  projectScopeTitle?: string;
  projectScope?: string[];
  technicalSpecs?: TechnicalSpecs;
  resultTitle?: string;
  result?: string;
  categorySlugs?: string[];
})[] = [
    {
      id: 'porsche',
      folderPath: '/portfolio/porsche_962c',
      src: '/portfolio/porsche_962c/1.webp',
      workflowImages: [
        '/videos/FrontEndTurn.webm',
        '/portfolio/porsche_962c/1.webp',
        '/portfolio/porsche_962c/2.webp',
        '/portfolio/porsche_962c/3.webp',
        '/portfolio/porsche_962c/4.webp',
        '/portfolio/porsche_962c/5.webp',
        '/portfolio/porsche_962c/Porsche962C_Takefuji_VRAY_Frontal_Color.png',
        '/portfolio/porsche_962c/Porsche962C_Takefuji_VRAY_Frontal_Clay.png',
        '/portfolio/porsche_962c/6.webp',
        '/portfolio/porsche_962c/7.webp',
        '/portfolio/porsche_962c/8.webp',
        '/portfolio/porsche_962c/9.webp',
        '/portfolio/porsche_962c/10.webp',
      ],
      title: 'Porsche 962 Takefuji',
      shortTitle: 'Porsche 962 Takefuji',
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
      title: "Ford '34 Legend Car | Vehicle Development",
      shortTitle: "Legend Car",
      subtitle: 'Automotive Design & Game-Ready Production',
      productionTitle: 'Production & Development',
      category: 'Automotive Design & Visualizations',
      categorySlug: 'automotive-design-visualizations',
      description: "Automotive Design & Game-Ready Production — Originally commissioned by a private client who owned and raced the vehicle, the Ford '34 Legend Car project began with the reconstruction and redesign of an existing coupe into a sedan configuration, expanded into a comprehensive game-ready asset.",
      polyCount: 'Game-Ready Modular Asset',
      textureRes: 'Multi-UDIM PBR Workflow',
      software: 'Autodesk Maya, Substance 3D Painter, UVLayout, V-Ray, Unreal Engine',
      projectOverview: `Originally commissioned by a private client who owned and raced the vehicle, the Ford '34 Legend Car project began with the reconstruction and redesign of an existing coupe into a sedan configuration, using 3D scan data as the foundation.

The initial work focused on accurately interpreting the scanned geometry, preserving the vehicle's proportions and mechanical characteristics while developing the requested bodywork modifications for manufacturing purposes.

Following the successful completion of the client commission, the project was independently expanded into a comprehensive, game-ready vehicle asset, combining detailed automotive modeling, modular construction and physically based materials.`,
      production: `The development involved reconstructing and refining the original scanned geometry, creating the sedan bodywork and preparing the model for its intended manufacturing application.

The subsequent independent development introduced additional vehicle components, a modular coupe configuration, detailed mechanical elements and optimized geometry suitable for real-time applications.

Multiple material variations were created, including clean racing liveries and weathered, rusted finishes, allowing the vehicle to be presented in different visual conditions.

The final asset was developed with game-production requirements in mind, incorporating structured topology, UV mapping, PBR texturing and modular components for greater flexibility across visualization and interactive applications.`,
      technicalSpecs: {
        modeling: 'Autodesk Maya · Sub-D · Scan Reconstruction · Hard Surface Modeling',
        uvMapping: 'UVLayout · Multi-UDIM Workflow',
        texturing: 'Substance 3D Painter · PBR Materials · Custom Liveries · Weathering & Rust',
        rendering: 'V-Ray · Automotive Visualization / Unreal Engine Path Tracing',
        production: 'Modular Vehicle Components · Game-Ready Geometry · Real-Time Asset Preparation',
      },
      result: `The finished Ford '34 Legend Car asset combines manufacturing-grade scan reconstruction with complete game-ready production standards. Featuring modular coupe and sedan body configurations, detailed mechanical components, and multi-condition PBR materials ranging from pristine racing liveries to weathered finishes, the vehicle is optimized for real-time engines, cinematics, and interactive digital experiences.`,
    },
    {
      id: 'bmw_m4_gt3',
      folderPath: '/portfolio/bmw_m4_gt3',
      src: '/portfolio/bmw_m4_gt3/dusko-avramovski-screenshot-5.jpg',
      workflowImages: [
        '/portfolio/bmw_m4_gt3/BMW_1.jpg',
        '/portfolio/bmw_m4_gt3/bmw2.jpg',
        '/portfolio/bmw_m4_gt3/bmw3.jpg',
        '/portfolio/bmw_m4_gt3/dusko-avramovski-screenshot-4.jpg',
        '/portfolio/bmw_m4_gt3/dusko-avramovski-screenshot-5.jpg',
        '/portfolio/bmw_m4_gt3/dusko-avramovski-screenshot-6.jpg',
        '/portfolio/bmw_m4_gt3/dusko-avramovski-screenshot-7.jpg',
      ],
      title: 'BMW M4 GT3',
      shortTitle: 'BMW M4 GT3',
      subtitle: 'Vehicle modeling for games, simulations and visualization',
      productionTitle: 'Where the experience comes from',
      category: 'Automotive Design & Visualizations',
      categorySlug: 'automotive-design-visualizations',
      description: 'Defiant Art builds accurate, production-ready vehicles for real-time engines and high-end visuals.',
      polyCount: 'Game-Ready & Sim-Racing LODs',
      textureRes: 'PBR Maps & Multi-Livery Setup',
      software: 'Autodesk Maya, Substance 3D Painter, V-Ray, Blender, Unreal Engine',
      projectOverview: 'Defiant Art builds accurate, production-ready vehicles for real-time engines and high-end visuals.',
      production: 'Before founding Defiant Art, Dushko Avramovski developed around ten vehicles for RaceRoom Racing Experience while working at Sim Sector Studios in Macedonia. Because of the non-disclosure agreements that cover this work, the BMW M4 GT3 is the only one we can show publicly. That experience taught us what a racing-sim car has to achieve: look convincing up close and still run smoothly with a full grid on track.',
      projectScopeTitle: 'What we offer',
      projectScope: [
        'Modeling from reference: exteriors and interiors built from your references, CAD data or manufacturer specifications.',
        'Optimization for real-time: clean geometry and multiple levels of detail for engines such as Unreal and Unity.',
        'PBR texturing and liveries: realistic materials for paint, carbon fiber, glass, rubber and metal, set up for multiple skins.',
        'Preparation for the engine: correctly separated and named parts, tested under different lighting, ready for your team to implement.',
        'Renders and animation: showcase images and turntables in V-Ray, Blender or Unreal.',
      ],
      technicalSpecs: {
        modeling: '',
        texturing: '',
        rendering: '',
        optimization: '',
      },
      resultTitle: 'How we work',
      result: 'Every project is a new, independent build, made from your own references and specifications. We agree the technical requirements up front, such as polygon budget, texture resolution and number of LODs, and deliver files ready for your pipeline.',
    },
    {
      id: 'ferrari_488_evo',
      folderPath: '/portfolio/ferrari_488_evo',
      src: '/portfolio/ferrari_488_evo/Ferrari.jpg',
      workflowImages: [
        '/portfolio/ferrari_488_evo/Ferrari.jpg',
        '/portfolio/ferrari_488_evo/ferrarireveal.jpg',
        '/portfolio/ferrari_488_evo/Frontal_Ferrari.jpg',
        '/portfolio/ferrari_488_evo/Frontal_Ferrari_clay.jpg',
        '/portfolio/ferrari_488_evo/AtSpeed.png',
        '/portfolio/ferrari_488_evo/Side.png',
        '/portfolio/ferrari_488_evo/Rear.png',
        '/portfolio/ferrari_488_evo/Number.png',
        '/portfolio/ferrari_488_evo/Cam4_TheFront_Color.effectsResult.png',
        '/portfolio/ferrari_488_evo/Cam5_Color.effectsResult.png',
        '/portfolio/ferrari_488_evo/Cam3_Color.png',
        '/portfolio/ferrari_488_evo/Cam3_Wireframe.effectsResult.png',
        '/portfolio/ferrari_488_evo/Cam1_Wireframe.effectsResult.png',
      ],
      title: 'Ferrari 488 Challenge EVO | Igor Stefanovski #108',
      shortTitle: 'Ferrari 488 EVO',
      subtitle: 'Automotive Visualization | Vehicle Development | Motorsport Livery',
      productionTitle: 'Production & Development',
      category: 'Automotive Design & Visualizations',
      categorySlug: 'automotive-design-visualizations',
      description: 'Automotive Visualization & Motorsport Livery — An independently developed project inspired by Macedonian racing driver Igor Stefanovski and his Ferrari 488 Challenge EVO for the European Hill Climb Championship.',
      polyCount: 'High-Fidelity CGI & Racing Spec',
      textureRes: 'Custom PBR Livery Maps',
      software: 'Autodesk Maya, V-Ray, Adobe Photoshop, Adobe Illustrator',
      projectOverview: `An independently developed automotive visualization project inspired by Macedonian racing driver Igor Stefanovski and his Ferrari 488 Challenge EVO, created to celebrate his participation in the European Hill Climb Championship.

The project began as a personal initiative to recreate the vehicle's distinctive racing identity, combining custom 3D modeling, motorsport livery development and photorealistic rendering.

As the real-world racing program evolved and official sponsorship details became available, the project expanded into a more comprehensive visualization featuring updated vehicle details, authentic racing graphics and custom presentation environments.`,
      production: `The initial development focused on modeling the vehicle's chassis and key aerodynamic components, including the front and rear bumpers, diffusers and rear wing. These elements provided the foundation for developing and testing the racing livery.

Further work involved refining the vehicle's mechanical and cockpit details, with particular attention to the visual accuracy of its racing configuration.

To complete the visualization, an existing Kunos Ferrari 488 EVO 3D model, provided by a fellow automotive enthusiast, was incorporated as a reference and production asset for elements not independently modeled.

The project also included the creation of the custom racing livery, incorporating the vehicle's distinctive Macedonian visual identity and sponsor graphics as they became publicly established.

Beyond the vehicle itself, dedicated studio and warehouse presentation environments were developed, including lighting equipment, fabric elements, racing accessories and cinematic compositions.

The final presentation combines detailed vehicle modeling, livery development, material work, lighting and automotive CGI.`,
      technicalSpecs: {
        modelingTitle: '3D Modeling',
        modeling: 'Automotive Hard Surface · Aerodynamic Components · Vehicle Detailing',
        liveryTitle: 'Livery Development',
        livery: 'Motorsport Graphics · Sponsor Placement · Custom Racing Identity',
        texturingTitle: 'Materials & Texturing',
        texturing: 'PBR Materials · Automotive Paint · Surface Detailing',
        renderingTitle: 'Visualization',
        rendering: 'Studio Rendering · Lighting · Automotive CGI · Scene Composition',
        productionTitle: 'Production',
        production: 'Autodesk Maya · V-Ray · Adobe Photoshop · Adobe Illustrator',
      },
      result: '',
    },
    {
      id: 'porsche_962',
      folderPath: '/portfolio/porsche_962_kremer_racing',
      src: '/portfolio/porsche_962_kremer_racing/fire_extinguisher.png',
      workflowImages: [
        '/portfolio/porsche_962_kremer_racing/fire_extinguisher.png',
        '/portfolio/porsche_962_kremer_racing/cockpit.png',
        '/portfolio/porsche_962_kremer_racing/Frontal_View_Cockpit.png',
        '/portfolio/porsche_962_kremer_racing/cockpit_view_AO-2.png',
        '/portfolio/porsche_962_kremer_racing/Frontal_Cabin_AO-2.png',
        '/portfolio/porsche_962_kremer_racing/SteeringWheel_01_wireframe.jpg',
        '/portfolio/porsche_962_kremer_racing/gearshaft.png',
        '/portfolio/porsche_962_kremer_racing/gearshaft.jpg',
        '/portfolio/porsche_962_kremer_racing/frontend.0006.png',
        '/portfolio/porsche_962_kremer_racing/turntable.00310.png',
        '/portfolio/porsche_962_kremer_racing/clay.00293.png',
        '/portfolio/porsche_962_kremer_racing/clay.00444.png',
        '/portfolio/porsche_962_kremer_racing/BaseColor_Wheel.jpg',
        '/portfolio/porsche_962_kremer_racing/brakedisc.jpg',
        '/portfolio/porsche_962_kremer_racing/brakedisc_flat_mix.jpg',
        '/portfolio/porsche_962_kremer_racing/Caliper_02.jpg',
        '/portfolio/porsche_962_kremer_racing/Caliper_Vray_Exploded.jpg',
        '/portfolio/porsche_962_kremer_racing/Caliper_wireframe_2.jpg',
        '/portfolio/porsche_962_kremer_racing/Screenshot 2026-10-29 130906.png',
      ],
      title: 'Motorsport Component & Cockpit Assets',
      shortTitle: 'Motorsport Component & Cockpit Assets',
      subtitle: 'Porsche 962C Kremer Racing Components',
      category: 'Games, Worlds, Characters & Assets',
      categorySlug: 'games-worlds',
      description: 'A collection of high-fidelity mechanical and cockpit assets developed for the Porsche 962C digital recreation, reproducing period motorsport construction and race-worn materials.',
      polyCount: 'High-Fidelity Mechanical Assets',
      textureRes: '2K & 4K PBR Textures',
      software: 'Autodesk Maya, V-Ray, Substance 3D Painter',
      projectOverview: 'A collection of high-fidelity mechanical and cockpit assets developed for the Porsche 962C digital recreation. The project focuses on reproducing the distinctive construction, material characteristics and race-worn appearance of period motorsport components for detailed automotive visualization.',
      production: 'Individual components were modeled and textured to capture their mechanical form, assembly details and surface character. Dedicated 2K and 4K textures support close-up presentation of metal finishes, painted surfaces, fabric, rubber, labels and signs of use. Wireframe, ambient occlusion and V-Ray renders showcase the geometry and final visual treatment.',
      projectScope: [
        'Detailed cockpit assembly, dashboard and instrumentation',
        'Brembo brake calipers and mechanical detailing',
        'Steering wheel, gearshift mechanism and fire extinguisher',
        'Bosch Motronic electronics, connectors and wiring',
        'UV mapping, 2K and 4K texture development and material definition',
        'Individual component renders and integrated cockpit visualization',
      ],
      technicalSpecs: {
        modeling: '',
        texturing: '',
        rendering: '',
        optimization: '',
      },
      result: 'A cohesive library of detailed Porsche 962C components, developed for high-resolution automotive imagery and close-up visualization. The assets preserve the visual identity of the original racing hardware while supporting both standalone product-style renders and integrated vehicle presentation.',
    },
    {
      id: 'racing_seat',
      folderPath: '/portfolio/racing_seat',
      src: '/portfolio/racing_seat/1_dushko-avramovski-schumacher-frontal.jpg',
      workflowImages: [
        '/portfolio/racing_seat/1_dushko-avramovski-schumacher-frontal.jpg',
        '/portfolio/racing_seat/dushko-avramovski-above-vettel-senna.jpg',
        '/portfolio/racing_seat/dushko-avramovski-alltogether-color.jpg',
        '/portfolio/racing_seat/dushko-avramovski-blackchair-rollcage.jpg',
        '/portfolio/racing_seat/dushko-avramovski-bottom-frameedited.jpg',
        '/portfolio/racing_seat/dushko-avramovski-bucklecloseup-updated.jpg',
        '/portfolio/racing_seat/dushko-avramovski-bucklecloseup-updatedwireframe.jpg',
        '/portfolio/racing_seat/dushko-avramovski-exploded-buckledevice.jpg',
        '/portfolio/racing_seat/dushko-avramovski-explodedview-persp.jpg',
        '/portfolio/racing_seat/dushko-avramovski-four-together.jpg',
        '/portfolio/racing_seat/dushko-avramovski-frombehind.jpg',
        '/portfolio/racing_seat/dushko-avramovski-frombehindhalfwireframefull.jpg',
        '/portfolio/racing_seat/dushko-avramovski-frontal-underneathcamera.jpg',
        '/portfolio/racing_seat/dushko-avramovski-frontalright-black-red.jpg',
        '/portfolio/racing_seat/dushko-avramovski-frontalright-schumacher.jpg',
        '/portfolio/racing_seat/dushko-avramovski-omp-and-sparco.jpg',
        '/portfolio/racing_seat/dushko-avramovski-senna-schumacher-frontal-fog.jpg',
        '/portfolio/racing_seat/dushko-avramovski-senna-schumi-fog.jpg',
        '/portfolio/racing_seat/dushko-avramovski-threespecs-side.jpg',
        '/portfolio/racing_seat/dushko-avramovski-twocarbondesigns-01.jpg',
        '/portfolio/racing_seat/dushko-avramovski-twocarbondesigns-02.jpg',
      ],
      title: 'Motorsport Racing Seats',
      shortTitle: 'Motorsport Racing Seats',
      // subtitle: 'Industrial Design & Automotive Visualization',
      productionTitle: 'Production Asset',
      category: 'Industrial Design & Automotive Visualization',
      categorySlug: 'product-industrial',
      categorySlugs: ['product-industrial', 'games-worlds'],
      description: 'Development of three distinct motorsport racing seat configurations, originally designed for 3D printing and physical manufacturing, expanded into high-end automotive visualization featuring detailed safety harnesses, buckle assemblies, and realistic upholstery materials.',
      polyCount: 'Hard Surface & 3D Printable',
      textureRes: 'PBR Fabric & Surface Shaders',
      software: 'Autodesk Maya, V-Ray Next, Unreal Engine',
      projectOverview: `Development of three distinct motorsport racing seat configurations, originally designed for 3D printing and physical manufacturing.

The project expanded beyond its initial manufacturing requirements into high-end automotive visualization, featuring fully equipped racing seats with detailed safety harnesses, buckle assemblies and realistic upholstery materials inspired by motorsport.`,
      production: `The production began with the development of three racing seat specifications, focusing on geometry precision and preparation for physical manufacturing and 3D printing.

The models were subsequently developed into high-fidelity visualization assets, incorporating detailed stitching, seatbelts, buckle mechanisms and surface treatments using suede, twill and leather materials.

Custom compositions, lighting setups and material development were created using V-Ray Next for Autodesk Maya. The assets were also brought into Unreal Engine, where immersive environments and cinematic presentations were developed to showcase the designs in different visual contexts.`,
      technicalSpecs: {
        modeling: 'Autodesk Maya · Hard Surface Modeling · Detailed Product Geometry',
        texturingTitle: 'Materials',
        texturing: 'Suede · Twill · Leather · Fabric & Surface Development',
        rendering: 'V-Ray Next · Unreal Engine · Photorealistic Visualization · Cinematic Lighting',
        productionTitle: 'Manufacturing Preparation',
        production: '3D Printable Geometry · Prototype Development · Manufacturing-Oriented Modeling',
      },
      result: `The final project combines manufacturing-oriented design with high-end automotive visualization, bridging the gap between physical product development and digital presentation.

Three distinct racing seat configurations were developed for physical production and further refined into detailed visualization assets suitable for product presentations, marketing materials and cinematic environments.`,
    },
    {
      id: 'belt_squat',
      folderPath: '/portfolio/Belt_Squat',
      src: '/portfolio/Belt_Squat/beltsquat_frontal_hero.png',
      workflowImages: [
        '/portfolio/Belt_Squat/beltsquat_frontal_hero.png',
        '/portfolio/Belt_Squat/BeltSquat_Hero_Discs.png',
        '/portfolio/Belt_Squat/BeltSquat_Hero_NoDiscs.png',
        '/portfolio/Belt_Squat/beltsquat_frontal_hero_empty.png',
        '/portfolio/Belt_Squat/beltsquat_side.png',
        '/portfolio/Belt_Squat/BeltSquat_Side(1).png',
        '/portfolio/Belt_Squat/belt_squat_right_side.png',
        '/portfolio/Belt_Squat/beltsquat_rear.png',
        '/portfolio/Belt_Squat/BeltSquat_Closer.png',
        '/portfolio/Belt_Squat/beltsquat_closeup.png',
        '/portfolio/Belt_Squat/beltsquat_panels.png',
        '/portfolio/Belt_Squat/band_peg.png',
      ],
      title: 'Belt Squat',
      shortTitle: 'Belt Squat',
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
      id: 'enforcerer',
      folderPath: '/portfolio/Enforcerer',
      src: '/portfolio/Enforcerer/2.png',
      workflowImages: [
        '/portfolio/Enforcerer/2.png',
        '/portfolio/Enforcerer/1.png',
        '/portfolio/Enforcerer/Shot0_Black.png',
        '/portfolio/Enforcerer/Shot4_Black.png',
        '/portfolio/Enforcerer/Shot8_Black.png',
        '/portfolio/Enforcerer/Shot8_White.png',
        '/portfolio/Enforcerer/Console_Frontal.png',
        '/portfolio/Enforcerer/FromSeatPOV.png',
        '/portfolio/Enforcerer/Board_PC_Black.png',
        '/portfolio/Enforcerer/Board_PC_White.png',
        '/portfolio/Enforcerer/body_ribs.png',
        '/portfolio/Enforcerer/pedal.png',
        '/portfolio/Enforcerer/Shot0_CloseUp_Black.png',
        '/portfolio/Enforcerer/Shot0_CloseUp_White.png',
      ],
      title: 'Enforcerer',
      shortTitle: 'Enforcerer',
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
      id: 'plae',
      folderPath: '/portfolio/Plae',
      src: '/portfolio/Plae/rise.00292.png',
      workflowImages: [
        '/portfolio/Plae/rise.00292.png',
        '/portfolio/Plae/Frontal.png',
        '/portfolio/Plae/FrontOn.png',
        '/portfolio/Plae/Side.png',
        '/portfolio/Plae/LeftSide.png',
        '/portfolio/Plae/Closeup.png',
        '/portfolio/Plae/CloseupGrips.png',
        '/portfolio/Plae/Board_Close.png',
        '/portfolio/Plae/MonitorFocus_CloseUp_Updated.png',
        '/portfolio/Plae/hangles_operation.00036.png',
      ],
      title: 'Plae',
      shortTitle: 'Plae',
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
      id: 'row',
      folderPath: '/portfolio/Row',
      src: '/portfolio/Row/handle_mechanism_black.png',
      workflowImages: [
        '/portfolio/Row/handle_mechanism_black.png',
        '/portfolio/Row/handle_mechanism_white.png',
        '/portfolio/Row/handle_black.png',
        '/portfolio/Row/grill_black.png',
        '/portfolio/Row/seat_black.png',
        '/portfolio/Row/side_pedals_black.png',
        '/portfolio/Row/wheel_logo_black.png',
      ],
      title: 'Row',
      shortTitle: 'Row',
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
      folderPath: '/portfolio/Windows',
      src: '/portfolio/Windows/Window_03.jpg',
      workflowImages: [
        '/portfolio/Windows/Window_03.jpg',
        '/portfolio/Windows/Window_03AO.jpg',
        '/portfolio/Windows/Cam1_Nimbus_plain.png',
        '/portfolio/Windows/Updated_Spacers.jpg',
      ],
      title: 'Windows',
      shortTitle: 'Windows',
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
      id: 'roadeone_tire',
      folderPath: '/portfolio/roadeone_tire',
      src: '/portfolio/roadeone_tire/Frontal Tilt.mp4',
      workflowImages: [
        '/portfolio/roadeone_tire/Frontal Tilt.mp4',
        '/portfolio/roadeone_tire/Tilted Color Video.mp4',
        '/portfolio/roadeone_tire/Screenshot 2026-11-27 114019.png',
        '/portfolio/roadeone_tire/Screenshot 2026-11-27 114026.png',
        '/portfolio/roadeone_tire/Screenshot 2026-11-27 114030.png',
        '/portfolio/roadeone_tire/Screenshot 2026-11-27 114037.png',
        '/portfolio/roadeone_tire/Screenshot 2026-11-27 114053.png',
      ],
      title: 'Roadeone Tire',
      shortTitle: 'Roadeone Tire',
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
      id: 'the_horizon_residence',
      folderPath: '/portfolio/digital_exterior',
      src: '/portfolio/digital_exterior/Vid 01.mp4',
      workflowImages: [
        '/portfolio/digital_exterior/Vid 01.mp4',
        '/portfolio/digital_exterior/Vid 02.mp4',
        '/portfolio/digital_exterior/Vid 03.mp4',
        '/portfolio/digital_exterior/Vid 04.mp4',
        '/portfolio/digital_exterior/Vid 05.mp4',
        '/portfolio/digital_exterior/Vid 06.mp4',
        '/portfolio/digital_exterior/Vid 07.mp4',
        '/portfolio/digital_exterior/Vid 08.mp4',
      ],
      title: 'The Horizon Residence',
      shortTitle: 'The Horizon Residence',
      category: 'Architecture & Digital Environments',
      categorySlug: 'architecture-environments',
      description: 'A high-end architectural visualization of a contemporary residential property, exploring the relationship between minimalist architecture, natural surroundings and modern interior living spaces.',
      polyCount: 'Real-Time Digital Environment',
      textureRes: 'PBR Architectural Materials',
      software: 'Unreal Engine, Twinmotion',
      projectOverview: `A high-end architectural visualization of a contemporary residential property, exploring the relationship between minimalist architecture, natural surroundings and modern interior living spaces.

The project focused on translating architectural design into a visually compelling digital experience through realistic materials, natural lighting and cinematic presentation.`,
      production: `The residential property was developed as a comprehensive digital environment, encompassing exterior architecture, interior spaces, landscaping and the surrounding natural environment.

Particular attention was given to architectural proportions, material authenticity, glazing, reflections and the interaction of natural light with interior and exterior surfaces.

Leveraging Unreal Engine and Twinmotion, the production explored multiple architectural perspectives through carefully composed camera sequences, immersive walkthroughs and aerial cinematics.`,
      projectScope: [
        'Interior and exterior architectural visualization',
        'Architectural scene development',
        'Material and surface development',
        'Natural lighting and atmospheric composition',
        'Landscaping and environmental integration',
        'Cinematic camera animation',
        'Architectural walkthroughs and aerial sequences',
        'Real-time rendering and visual presentation',
      ],
      technicalSpecs: {
        modeling: '',
        texturing: '',
        rendering: '',
        optimization: '',
      },
      result: `The final production presents a cohesive architectural experience that communicates the property's spatial qualities, material identity and relationship with its surrounding environment.

Through cinematic visualization and real-time rendering technology, the project brings architectural design to life beyond conventional static imagery.`,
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
      shortTitle: 'Project 1',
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
      id: 'project_2',
      folderPath: '/portfolio/post_2',
      src: '/portfolio/post_2/1_cleaned.png',
      workflowImages: [
        '/portfolio/post_2/1_cleaned.png',
        '/portfolio/post_2/2_cleaned.png',
        '/portfolio/post_2/3_cleaned.png',
        '/portfolio/post_2/4_cleaned.png',
      ],
      title: 'Project 2',
      shortTitle: 'Project 2',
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
      id: 'project_3',
      folderPath: '/portfolio/post_3',
      src: '/portfolio/post_3/1_2_cleaned.png',
      workflowImages: [
        '/portfolio/post_3/1_2_cleaned.png',
        '/portfolio/post_3/2_2_cleaned.png',
        '/portfolio/post_3/3_cleaned.png',
        '/portfolio/post_3/4_cleaned.png',
        '/portfolio/post_3/5_cleaned.png',
        '/portfolio/post_3/6_cleaned.png',
      ],
      title: 'Project 3',
      shortTitle: 'Project 3',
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
      id: 'project_4',
      folderPath: '/portfolio/post_4',
      src: '/portfolio/post_4/zafir1_cleaned.png',
      workflowImages: [
        '/portfolio/post_4/zafir1_cleaned.png',
        '/portfolio/post_4/zafir2_cleaned.png',
        '/portfolio/post_4/zafir3_cleaned.png',
        '/portfolio/post_4/zafir4_cleaned.png',
        '/portfolio/post_4/5_cleaned.jpg',
      ],
      title: 'Project 4',
      shortTitle: 'Project 4',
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
      id: 'project_5',
      folderPath: '/portfolio/post_5',
      src: '/portfolio/post_5/1_cleaned.png',
      workflowImages: [
        '/portfolio/post_5/1_cleaned.png',
        '/portfolio/post_5/22_cleaned.png',
        '/portfolio/post_5/tehnicki_cleaned.png',
      ],
      title: 'Project 5',
      shortTitle: 'Project 5',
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
      id: 'project_6',
      folderPath: '/portfolio/post_6',
      src: '/portfolio/post_6/1.png',
      workflowImages: [
        '/portfolio/post_6/1.png',
        '/portfolio/post_6/2.png',
      ],
      title: 'Project 6',
      shortTitle: 'Project 6',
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
      id: 'project_7',
      folderPath: '/portfolio/post_7',
      src: '/portfolio/post_7/1_cleaned.png',
      workflowImages: [
        '/portfolio/post_7/1_cleaned.png',
        '/portfolio/post_7/2_cleaned.png',
        '/portfolio/post_7/3_cleaned.png',
        '/portfolio/post_7/4_cleaned.png',
        '/portfolio/post_7/5_cleaned.png',
      ],
      title: 'Project 7',
      shortTitle: 'Project 7',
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
      id: 'project_8',
      folderPath: '/portfolio/post_8',
      src: '/portfolio/post_8/1_cleaned.png',
      workflowImages: [
        '/portfolio/post_8/1_cleaned.png',
        '/portfolio/post_8/2_cleaned.png',
        '/portfolio/post_8/3_cleaned.png',
        '/portfolio/post_8/4_cleaned.png',
        '/portfolio/post_8/5_cleaned.png',
      ],
      title: 'Project 8',
      shortTitle: 'Project 8',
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
      id: 'project_9',
      folderPath: '/portfolio/post_9',
      src: '/portfolio/post_9/1_cleaned.png',
      workflowImages: [
        '/portfolio/post_9/1_cleaned.png',
        '/portfolio/post_9/2_cleaned.jpg',
        '/portfolio/post_9/3_cleaned.jpg',
        '/portfolio/post_9/4_cleaned.png',
      ],
      title: 'Project 9',
      shortTitle: 'Project 9',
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

  const categorySlugs = item.categorySlugs || [item.categorySlug];

  return {
    ...item,
    src,
    workflowImages,
    projectOverview,
    production,
    technicalSpecs,
    result,
    categorySlugs,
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
