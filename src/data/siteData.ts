export const SITE_IMAGES = {
  commercialSite: {
    src: '/src/assets/images/hero_ghana_commercial_site_1796567855793.jpg',
    alt: 'Illustrative Ghanaian civil engineers and site personnel in hard hats and high-visibility vests reviewing construction blueprints beside a reinforced concrete structure in Accra, Ghana.',
    caption: 'Illustrative scene: Reinforced concrete commercial construction & site drawing review in Accra, Ghana.',
  },
  residentialVilla: {
    src: '/src/assets/images/hero_ghana_residential_villa_1796567855765.jpg',
    alt: 'Illustrative modern contemporary two-storey Ghanaian residential home with natural stone cladding, paved driveway, and tropical landscaping in the Oyarifa hills area, Accra.',
    caption: 'Illustrative scene: Contemporary Ghanaian residential property design with natural stone and terracotta finishes.',
  },
  infrastructureEarthworks: {
    src: '/src/assets/images/hero_ghana_infrastructure_earthworks_1796567856537.jpg',
    alt: 'Illustrative civil engineering roadbed grading and reinforced concrete drainage construction on laterite soil in Greater Accra, Ghana.',
    caption: 'Illustrative scene: Civil earthworks, excavator grading, and concrete storm drainage channel in Greater Accra.',
  },
  foundationRebar: {
    src: '/src/assets/images/ghana_foundation_rebar_concrete_1796567856503.jpg',
    alt: 'Illustrative Ghanaian construction workers in safety helmets tying steel rebar reinforcement cages inside a building foundation excavation.',
    caption: 'Illustrative scene: Steel reinforcement assembly and concrete footing preparation.',
  },
  blockworkEngineers: {
    src: '/src/assets/images/ghana_blockwork_engineers_1796567857478.jpg',
    alt: 'Illustrative Ghanaian civil engineers in hard hats inspecting sandcrete cement-block masonry walls and reinforced concrete beams on site.',
    caption: 'Illustrative scene: Sandcrete blockwork and structural beam inspection in natural Ghanaian daylight.',
  },
  undevelopedPlot: {
    src: '/src/assets/images/ghana_undeveloped_plot_oyarifa_1796567857682.jpg',
    alt: 'Illustrative undeveloped laterite building plot with wooden boundary survey stakes and green hills resembling Oyarifa East, Accra, Ghana.',
    caption: 'Illustrative scene: Surveyed undeveloped building plot on laterite ground near green hills.',
  },
} as const;

export interface HeroSlide {
  id: string;
  headline: string;
  supportingText: string;
  image: typeof SITE_IMAGES[keyof typeof SITE_IMAGES];
  kicker: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    kicker: 'Oyarifa East, Accra · Established 2006',
    headline: 'Solid Foundations. Sustainable Progress.',
    supportingText: 'Take the next step towards your construction and infrastructure development goals.',
    image: SITE_IMAGES.commercialSite,
  },
  {
    id: 'slide-2',
    kicker: 'Residential · Commercial · Civil Infrastructure',
    headline: 'Building Structures. Shaping Communities.',
    supportingText: 'Explore civil engineering and construction project enquiries for residential, commercial and infrastructure development.',
    image: SITE_IMAGES.residentialVilla,
  },
  {
    id: 'slide-3',
    kicker: 'Accra & Across Ghana · Project Enquiries',
    headline: 'From the Ground Up, Every Detail Matters.',
    supportingText: 'Connect with LANDROCKS to discuss your construction plans and project requirements.',
    image: SITE_IMAGES.infrastructureEarthworks,
  },
];

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  enquiryFocus: string[];
  quoteTypeValue: string;
  image: typeof SITE_IMAGES[keyof typeof SITE_IMAGES];
}

export const PROPOSED_SERVICES: ServiceCategory[] = [
  {
    id: 'civil-engineering-works',
    number: '01',
    title: 'Civil engineering works',
    shortDescription:
      'Proposed enquiry category for civil works covering site grading, structural support, drainage planning, and community access infrastructure.',
    enquiryFocus: ['Topographical coordination', 'Structural civil works', 'Drainage & access alignment'],
    quoteTypeValue: 'Civil infrastructure',
    image: SITE_IMAGES.infrastructureEarthworks,
  },
  {
    id: 'residential-building-construction',
    number: '02',
    title: 'Residential building construction',
    shortDescription:
      'Proposed enquiry category for single-family homes, multi-storey residences, and gated residential compounds tailored for Ghanaian living.',
    enquiryFocus: ['Family homes & villas', 'Multi-unit residential builds', 'Compound walls & exterior paving'],
    quoteTypeValue: 'Residential construction',
    image: SITE_IMAGES.residentialVilla,
  },
  {
    id: 'commercial-building-construction',
    number: '03',
    title: 'Commercial building construction',
    shortDescription:
      'Proposed enquiry category for office structures, retail complexes, mixed-use developments, and light commercial facilities.',
    enquiryFocus: ['Reinforced concrete frames', 'Office & retail shells', 'Site access & parking layouts'],
    quoteTypeValue: 'Commercial construction',
    image: SITE_IMAGES.commercialSite,
  },
  {
    id: 'foundation-structural-works',
    number: '04',
    title: 'Foundation and structural works',
    shortDescription:
      'Proposed enquiry category focused on substructure excavation, steel reinforcement, strip or pad footings, retaining walls, and structural frames.',
    enquiryFocus: ['Substructure excavation', 'Rebar & concrete footings', 'Columns, beams & suspended slabs'],
    quoteTypeValue: 'Foundation works',
    image: SITE_IMAGES.foundationRebar,
  },
  {
    id: 'site-preparation-earthworks',
    number: '05',
    title: 'Site preparation and earthworks',
    shortDescription:
      'Proposed enquiry category for land clearing, cut-and-fill levelling, soil compaction, and plot boundary preparation prior to building.',
    enquiryFocus: ['Vegetation & debris clearing', 'Laterite levelling & compaction', 'Setting out & site access'],
    quoteTypeValue: 'Site preparation',
    image: SITE_IMAGES.undevelopedPlot,
  },
  {
    id: 'road-drainage-construction',
    number: '06',
    title: 'Road and drainage construction',
    shortDescription:
      'Proposed enquiry category for estate access roads, storm-water concrete drains, culverts, and surface runoff management.',
    enquiryFocus: ['Reinforced storm drains', 'Sub-base preparation & grading', 'Culvert & kerb installation'],
    quoteTypeValue: 'Road construction',
    image: SITE_IMAGES.infrastructureEarthworks,
  },
  {
    id: 'land-property-development',
    number: '07',
    title: 'Land and property development',
    shortDescription:
      'Proposed enquiry category for coordinated multi-plot housing concepts, estate infrastructure staging, and phased build planning.',
    enquiryFocus: ['Phased plot development', 'Estate utility corridors', 'Perimeter & access structuring'],
    quoteTypeValue: 'Property development',
    image: SITE_IMAGES.residentialVilla,
  },
  {
    id: 'renovation-refurbishment',
    number: '08',
    title: 'Renovation and building refurbishment',
    shortDescription:
      'Proposed enquiry category for structural upgrades, building extensions, façade renewals, and interior remodelling of existing properties.',
    enquiryFocus: ['Structural extensions', 'Roof & façade renewal', 'Interior space reconfiguration'],
    quoteTypeValue: 'Renovation',
    image: SITE_IMAGES.blockworkEngineers,
  },
  {
    id: 'construction-project-planning',
    number: '09',
    title: 'Construction project planning',
    shortDescription:
      'Proposed enquiry category for early-stage scope structuring, milestone sequencing, material readiness discussions, and pre-build coordination.',
    enquiryFocus: ['Scope & stage breakdown', 'Pre-construction readiness', 'Material & site scheduling discussions'],
    quoteTypeValue: 'Other',
    image: SITE_IMAGES.commercialSite,
  },
];

export const CIVIL_ENGINEERING_CATEGORIES = [
  {
    id: 'site-development',
    number: '01',
    title: 'Site development',
    description:
      'Transforming raw or uneven plots into build-ready ground through careful boundary coordination, access planning, and surface grading tailored to local Ghanaian terrain.',
    considerations: ['Plot topography & slope assessment', 'Temporary access & staging space', 'Surface runoff direction'],
    image: SITE_IMAGES.undevelopedPlot,
  },
  {
    id: 'earthworks',
    number: '02',
    title: 'Earthworks',
    description:
      'Mechanical excavation, laterite cut-and-fill balancing, trenching, and layer-by-layer compaction to establish stable ground before structural work begins.',
    considerations: ['Bulk excavation & trenching', 'Backfilling & mechanical compaction', 'Spoil material management'],
    image: SITE_IMAGES.infrastructureEarthworks,
  },
  {
    id: 'foundations',
    number: '03',
    title: 'Foundations',
    description:
      'Substructure construction aligned with qualified structural engineering drawings—covering strip footings, isolated pads, raft foundations, and retaining structures.',
    considerations: ['Footing excavation & blinding', 'Steel reinforcement placement', 'Foundation concrete & curing'],
    image: SITE_IMAGES.foundationRebar,
  },
  {
    id: 'concrete-structures',
    number: '04',
    title: 'Concrete structures',
    description:
      'Reinforced concrete columns, beams, shear walls, staircases, and suspended floor slabs executed with disciplined formwork, reinforcement spacing, and curing.',
    considerations: ['Formwork alignment & propping', 'Steel bar tying & cover blocks', 'Concrete batching & vibration'],
    image: SITE_IMAGES.commercialSite,
  },
  {
    id: 'drainage-infrastructure',
    number: '05',
    title: 'Drainage infrastructure',
    description:
      'Reinforced concrete U-drains, trapezoidal channels, and storm-water culverts designed to protect roads, compounds, and foundations during heavy tropical rains.',
    considerations: ['Storm-water channel gradient', 'Reinforced drain walls & aprons', 'Culvert crossings & outfalls'],
    image: SITE_IMAGES.infrastructureEarthworks,
  },
  {
    id: 'road-infrastructure',
    number: '06',
    title: 'Road infrastructure',
    description:
      'Access road sub-base preparation, laterite shaping, kerbstone installation, and durable paved or surfaced driveways for estates and commercial sites.',
    considerations: ['Sub-grade & base compaction', 'Edge kerbs & camber profile', 'Paving blocks or asphalt readiness'],
    image: SITE_IMAGES.infrastructureEarthworks,
  },
  {
    id: 'building-construction',
    number: '07',
    title: 'Building construction',
    description:
      'Integrated structural frame and sandcrete blockwork execution from substructure through roofing, services rough-in, and architectural finishes.',
    considerations: ['Sandcrete masonry & lintels', 'Roof truss & sheet installation', 'Plastering, MEP & external works'],
    image: SITE_IMAGES.blockworkEngineers,
  },
  {
    id: 'civil-infrastructure-development',
    number: '08',
    title: 'Civil infrastructure development',
    description:
      'Coordinated multi-stage civil works connecting earthworks, perimeter retaining walls, drainage corridors, and primary structures on larger land parcels.',
    considerations: ['Phased civil work sequencing', 'Retaining walls & boundary security', 'Utility trench coordination'],
    image: SITE_IMAGES.commercialSite,
  },
];

export const COMPANY_HIGHLIGHTS = [
  { label: 'Established in 2006', detail: 'Publicly listed business heritage (GhanaYello)' },
  { label: 'Civil Engineering and Construction', detail: 'Proposed residential, commercial & civil enquiry scope' },
  { label: 'Building Project Enquiries', detail: 'Structured consultation & quotation intake' },
  { label: 'Based in Ghana', detail: 'OE 52A, Oyarifa East, Accra' },
];

export const PROPOSED_VALUES = [
  {
    number: '01',
    title: 'Professionalism',
    description: 'Courteous, structured engagement from initial project enquiry through planning discussions.',
  },
  {
    number: '02',
    title: 'Strong foundations',
    description: 'Prioritising sound ground preparation, reinforcement discipline, and structural integrity.',
  },
  {
    number: '03',
    title: 'Quality-conscious workmanship',
    description: 'Respecting established engineering drawings, material standards, and careful site supervision.',
  },
  {
    number: '04',
    title: 'Responsible construction practices',
    description: 'Supporting safe site conduct, protective equipment usage, and mindful drainage planning.',
  },
  {
    number: '05',
    title: 'Attention to detail',
    description: 'Reviewing alignment, levels, concrete curing, and finishes across every construction stage.',
  },
  {
    number: '06',
    title: 'Integrity',
    description: 'Honest scope conversations without inflated promises or unverified performance claims.',
  },
  {
    number: '07',
    title: 'Clear communication',
    description: 'Direct updates tailored for both local clients in Accra and diaspora clients building from abroad.',
  },
];

export interface TimelineStage {
  stageNumber: number;
  title: string;
  summary: string;
  activities: string[];
  image: typeof SITE_IMAGES[keyof typeof SITE_IMAGES];
}

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    stageNumber: 1,
    title: 'Land and site assessment',
    summary:
      'Every durable structure begins with verifying plot boundaries, observing natural ground slopes, soil appearance, access roads, and drainage paths.',
    activities: [
      'Confirming site plan and physical boundary pillars',
      'Observing topography and seasonal water runoff routes',
      'Coordinating soil investigations and qualified engineering drawings',
    ],
    image: SITE_IMAGES.undevelopedPlot,
  },
  {
    stageNumber: 2,
    title: 'Site clearing and preparation',
    summary:
      'Clearing vegetation, levelling uneven areas, establishing safe site access, and setting out building lines accurately using pegs and profile boards.',
    activities: [
      'Vegetation clearing and topsoil stripping',
      'Plot grading and temporary material staging setup',
      'Setting out building corners and foundation widths',
    ],
    image: SITE_IMAGES.infrastructureEarthworks,
  },
  {
    stageNumber: 3,
    title: 'Excavation and foundation works',
    summary:
      'Trench or pad excavation to design depth, concrete blinding, steel reinforcement cage assembly, and pouring structural footings.',
    activities: [
      'Excavating trenches or column bases to structural specifications',
      'Fabricating and placing steel rebar cages with spacer blocks',
      'Pouring and curing foundation concrete and substructure blockwork',
    ],
    image: SITE_IMAGES.foundationRebar,
  },
  {
    stageNumber: 4,
    title: 'Structural construction',
    summary:
      'Erecting the primary load-bearing skeleton—reinforced concrete columns, floor beams, staircases, and suspended slabs—guided by engineering drawings.',
    activities: [
      'Formwork carpentry and structural propping',
      'Reinforcement inspection prior to concrete placement',
      'Controlled pouring, vibration, and moist curing of slabs and beams',
    ],
    image: SITE_IMAGES.commercialSite,
  },
  {
    stageNumber: 5,
    title: 'Blockwork and roofing',
    summary:
      'Enclosing the structure with well-bonded sandcrete cement-block walls, reinforced lintels, ring beams, and weather-tight roof framing.',
    activities: [
      'Plumb sandcrete masonry walling and window/door openings',
      'Casting structural lintels and parapet or gable beams',
      'Erecting timber or steel roof trusses and roofing sheets',
    ],
    image: SITE_IMAGES.blockworkEngineers,
  },
  {
    stageNumber: 6,
    title: 'Infrastructure and building finishes',
    summary:
      'Installing concealed plumbing and electrical conduits, plastering, tiling, glazing, perimeter walls, storm drainage, and compound paving.',
    activities: [
      'First-fix mechanical, electrical, and plumbing installation',
      'Internal/external rendering, screed, ceiling, and glazing',
      'Compound drainage, septic infrastructure, and driveway paving',
    ],
    image: SITE_IMAGES.infrastructureEarthworks,
  },
  {
    stageNumber: 7,
    title: 'Completion and handover',
    summary:
      'Final snag inspections, site cleanup, testing of building utilities, and structured walkthrough prior to occupation or commissioning.',
    activities: [
      'Joint quality walkthrough and snag list resolution',
      'Testing water supply, drainage flow, and electrical circuits',
      'Final site clearance and key handover',
    ],
    image: SITE_IMAGES.residentialVilla,
  },
];

export type GalleryCategory =
  | 'All'
  | 'Residential architecture'
  | 'Commercial buildings'
  | 'Civil infrastructure'
  | 'Foundation works'
  | 'Site development'
  | 'Construction in progress'
  | 'Road and drainage infrastructure'
  | 'Modern Ghanaian property designs';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  locationContext: string;
  description: string;
  image: typeof SITE_IMAGES[keyof typeof SITE_IMAGES];
  aspectClass: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Residential architecture',
  'Commercial buildings',
  'Civil infrastructure',
  'Foundation works',
  'Site development',
  'Construction in progress',
  'Road and drainage infrastructure',
  'Modern Ghanaian property designs',
];

export const ILLUSTRATIVE_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Contemporary Two-Storey Hillside Residence',
    category: 'Residential architecture',
    locationContext: 'Illustrative Oyarifa / Aburi hills setting',
    description:
      'Educational architectural illustration featuring natural stone cladding, warm sandstone stucco, shaded glazing, and permeable compound paving.',
    image: SITE_IMAGES.residentialVilla,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-2',
    title: 'Multi-Storey Reinforced Concrete Frame & Drawing Review',
    category: 'Commercial buildings',
    locationContext: 'Illustrative Greater Accra commercial zone',
    description:
      'Educational scene showing engineers in PPE reviewing technical blueprints alongside cast-in-situ concrete columns and formwork.',
    image: SITE_IMAGES.commercialSite,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-3',
    title: 'Substructure Steel Rebar Cage Assembly',
    category: 'Foundation works',
    locationContext: 'Illustrative Accra building foundation',
    description:
      'Educational photograph depicting workers tying high-tensile steel reinforcement bars within excavated foundation trenches.',
    image: SITE_IMAGES.foundationRebar,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    title: 'Storm-Water Concrete Drain & Roadbed Grading',
    category: 'Road and drainage infrastructure',
    locationContext: 'Illustrative Greater Accra corridor',
    description:
      'Educational civil engineering scene illustrating excavator earthmoving next to newly poured reinforced concrete storm channels.',
    image: SITE_IMAGES.infrastructureEarthworks,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-5',
    title: 'Surveyed Laterite Plot Ready for Earthworks',
    category: 'Site development',
    locationContext: 'Illustrative Oyarifa East terrain',
    description:
      'Educational illustration of cleared red laterite ground marked with wooden boundary stakes prior to setting out.',
    image: SITE_IMAGES.undevelopedPlot,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-6',
    title: 'Sandcrete Blockwork & Structural Beam Inspection',
    category: 'Construction in progress',
    locationContext: 'Illustrative Oyarifa residential build',
    description:
      'Educational scene of site engineers inspecting cement-block wall alignment and reinforced concrete ring beams.',
    image: SITE_IMAGES.blockworkEngineers,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-7',
    title: 'Corridor Earthmoving & Civil Site Access',
    category: 'Civil infrastructure',
    locationContext: 'Illustrative Greater Accra peri-urban zone',
    description:
      'Educational reference showing coordinated earthworks, heavy plant operation, and drainage alignment in tropical daylight.',
    image: SITE_IMAGES.infrastructureEarthworks,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-8',
    title: 'Modern Ghanaian Villa Facade & Landscape Integration',
    category: 'Modern Ghanaian property designs',
    locationContext: 'Illustrative Greater Accra residential setting',
    description:
      'Educational design study balancing tropical overhang protection, stone accents, and manicured compound greenery.',
    image: SITE_IMAGES.residentialVilla,
    aspectClass: 'aspect-[16/10]',
  },
];

export interface ReadinessItem {
  id: string;
  label: string;
  guidance: string;
}

export const READINESS_CHECKLIST_ITEMS: ReadinessItem[] = [
  {
    id: 'acquired-land',
    label: 'Acquired land',
    guidance: 'Confirm physical possession of the plot and clear site access for assessment.',
  },
  {
    id: 'verified-documentation',
    label: 'Verified land documentation',
    guidance: 'Conduct independent legal and Lands Commission searches on indentures, site plans, or title.',
  },
  {
    id: 'defined-requirements',
    label: 'Defined project requirements',
    guidance: 'Clarify building purpose, number of floors or rooms, compound needs, and functional priorities.',
  },
  {
    id: 'architectural-drawings',
    label: 'Obtained architectural drawings where required',
    guidance: 'Prepare scaled floor plans, elevations, and site layouts ready for structural review and permitting.',
  },
  {
    id: 'engineering-requirements',
    label: 'Discussed engineering requirements with qualified professionals',
    guidance: 'Engage qualified structural/civil professionals for soil checks, foundation design, and structural drawings.',
  },
  {
    id: 'estimated-budget',
    label: 'Prepared an estimated budget',
    guidance: 'Outline available capital, phased funding milestones, and a sensible contingency reserve.',
  },
  {
    id: 'permits-approvals',
    label: 'Investigated applicable permits and approvals',
    guidance: 'Check relevant Municipal or District Assembly building permit requirements before commencing site works.',
  },
  {
    id: 'preferred-timeline',
    label: 'Identified preferred construction timeline',
    guidance: 'Determine desired start window and whether the build will run continuously or in defined phases.',
  },
];

export interface ResourceArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  keyTakeaways: string[];
  paragraphs: string[];
  image: typeof SITE_IMAGES[keyof typeof SITE_IMAGES];
}

export const CONSTRUCTION_RESOURCES: ResourceArticle[] = [
  {
    id: 'preparing-land-ghana',
    category: 'Site Preparation',
    readTime: '4 min read',
    title: 'Preparing land for construction in Ghana',
    excerpt:
      'Key pre-build checks—from verifying plot boundaries and soil conditions to clearing vegetation and planning seasonal drainage.',
    keyTakeaways: [
      'Confirm physical boundary pillars match your certified site plan before clearing.',
      'Inspect how rainwater flows across the plot during heavy downpours.',
      'Plan material access routes for tipper trucks and concrete mixers early.',
    ],
    paragraphs: [
      'Successful construction in Accra and surrounding growth corridors such as Oyarifa East begins long before trenches are dug. Confirming your physical plot boundaries against a verified site plan helps prevent costly encroachments or fence-wall disputes with neighbours.',
      'Once legal documentation is independently verified, evaluate the terrain itself. Plots near hillsides or low-lying plains experience very different stormwater runoff patterns. Identifying natural water paths early allows you to plan retaining walls, plot elevation, and compound drains properly.',
      'Finally, ensure access routes can accommodate heavy delivery vehicles, and arrange safe areas on site for storing sand, aggregates, cement, and reinforcement steel away from moisture.',
    ],
    image: SITE_IMAGES.undevelopedPlot,
  },
  {
    id: 'understanding-foundations',
    category: 'Structural Engineering',
    readTime: '5 min read',
    title: 'Understanding building foundations',
    excerpt:
      'Why soil type, ground water levels, and qualified structural design determine the right foundation system for your property.',
    keyTakeaways: [
      'Never copy a neighbouring building’s foundation depth without checking your own soil.',
      'Proper steel reinforcement, cover blocks, and concrete curing protect substructure durability.',
      'Substructure drainage prevents dampness and premature wall deterioration.',
    ],
    paragraphs: [
      'Every building transfers its entire dead and live load into the ground beneath it. In Greater Accra, soil profiles can vary significantly even within the same neighbourhood—ranging from firm red laterite to expansive clay or rocky outcrops.',
      'Qualified structural engineers specify foundation types—such as strip footings, isolated pads with ground beams, or raft slabs—based on building weight and soil bearing capacity. Skipping proper soil evaluation can lead to differential settlement and structural cracking later.',
      'During execution, attention to trench levelness, concrete blinding, clean steel reinforcement tied with adequate concrete cover, and thorough curing establishes the dependable base a long-lasting structure requires.',
    ],
    image: SITE_IMAGES.foundationRebar,
  },
  {
    id: 'main-stages-construction',
    category: 'Project Lifecycle',
    readTime: '5 min read',
    title: 'The main stages of building construction',
    excerpt:
      'A clear walkthrough from site clearing and substructure works through superstructure concrete, blockwork, roofing, and finishing.',
    keyTakeaways: [
      'Substructure works set the accuracy and level for every floor above.',
      'Superstructure frames and sandcrete masonry require strict alignment and curing discipline.',
      'Services rough-in (plumbing and electrical) should be coordinated before plastering.',
    ],
    paragraphs: [
      'Understanding construction in distinct stages makes budgeting, supervision, and milestone scheduling much easier. Projects typically start with site clearing and setting out, followed by excavation, foundation concrete, and substructure blockwork up to oversite concrete.',
      'Next comes the superstructure: reinforced concrete columns, beams, suspended slabs (for multi-storey builds), and sandcrete cement-block masonry. Once roof trusses and covering sheets are installed, the building becomes weather-protected for interior work.',
      'The finishing phase integrates electrical conduits, plumbing pipes, plastering, screeding, ceiling installation, windows, doors, painting, and external compound drainage and paving.',
    ],
    image: SITE_IMAGES.blockworkEngineers,
  },
  {
    id: 'preparing-construction-budget',
    category: 'Budget Planning',
    readTime: '4 min read',
    title: 'Preparing a construction budget',
    excerpt:
      'How to structure phased budgets, account for material price shifts, and maintain a sensible contingency reserve without guesswork.',
    keyTakeaways: [
      'Separate land, professional design/permit fees, core structural shell, and finishes.',
      'Align procurement timing with actual site progress rather than buying fragile materials too early.',
      'Always hold a dedicated contingency reserve for unforeseen ground or market adjustments.',
    ],
    paragraphs: [
      'A realistic construction budget covers more than cement, iron rods, and blocks. Begin by listing pre-construction costs—land verification, surveying, architectural and structural drawings, and applicable assembly permits.',
      'Break physical construction into measurable stages: substructure, superstructure shell, roofing, mechanical/electrical installations, finishes, and external compound works (fence wall, gate, septic system, drainage, and paving).',
      'Because material prices and site conditions can evolve during a multi-month build, keeping a contingency buffer and reviewing stage-by-stage bills of quantities with qualified professionals protects your financial plan.',
    ],
    image: SITE_IMAGES.commercialSite,
  },
  {
    id: 'property-development-considerations',
    category: 'Property Development',
    readTime: '4 min read',
    title: 'Important considerations in property development',
    excerpt:
      'Balancing plot orientation, utility infrastructure, stormwater drainage, and long-term maintenance before breaking ground.',
    keyTakeaways: [
      'Orient living and working spaces thoughtfully for tropical cross-ventilation and shade.',
      'Plan water storage, waste systems, and storm drainage as part of the core site layout.',
      'Durable exterior materials reduce ongoing maintenance costs in humid coastal or hill climates.',
    ],
    paragraphs: [
      'Thoughtful property development looks beyond floor area to long-term usability and resilience. In Ghana’s tropical climate, roof overhangs, window placement for natural cross-ventilation, and shaded outdoor areas directly improve daily comfort.',
      'Equally important is civil site infrastructure: adequate perimeter storm drainage, dependable water storage provisions, properly positioned septic or biodigester systems, and safe driveway turning areas.',
      'Selecting durable masonry finishes, weather-resistant exterior paints, and quality waterproofing details during the initial build reduces expensive remedial work years later.',
    ],
    image: SITE_IMAGES.residentialVilla,
  },
  {
    id: 'planning-from-abroad',
    category: 'Diaspora Guide',
    readTime: '5 min read',
    title: 'Planning a construction project while living abroad',
    excerpt:
      'Practical steps for Ghanaian diaspora clients to maintain clarity over documentation, milestones, budgeting, and site communication.',
    keyTakeaways: [
      'Complete land verification and architectural drawings before committing build funds.',
      'Structure communication around defined construction milestones and photo/video documentation.',
      'Avoid informal verbal agreements; insist on clear written scopes and stage checklists.',
    ],
    paragraphs: [
      'Building a home or investment property in Ghana while living in the UK, Europe, North America, or elsewhere requires disciplined planning before work starts on site. Rushing into construction via informal family arrangements without verified documents or proper drawings is one of the commonest sources of stress.',
      'Start by assembling clear architectural and structural plans, confirming permit pathways, and breaking the project into transparent milestones—such as foundation completion, lintel level, roofing, and finishing.',
      'Establish agreed communication channels, scheduled progress updates with dated site photography, and independent verification points so you always know how your project is advancing.',
    ],
    image: SITE_IMAGES.commercialSite,
  },
  {
    id: 'questions-before-hiring',
    category: 'Client Readiness',
    readTime: '4 min read',
    title: 'Questions to ask before hiring a contractor',
    excerpt:
      'Essential due-diligence questions regarding scope clarity, site supervision, safety practices, and quality control.',
    keyTakeaways: [
      'Ask how daily site supervision and structural drawing compliance are handled.',
      'Clarify what is included and excluded in any written quotation or scope outline.',
      'Confirm site safety expectations, worker protective gear, and progress reporting cadence.',
    ],
    paragraphs: [
      'Choosing a construction partner starts with asking clear, grounded questions. Ask how the team interprets architectural and structural engineering drawings, and who supervises daily concrete mixing, rebar placement, and masonry alignment on site.',
      'Request clarity on what a quotation covers—specifically whether earthworks, formwork, material haulage, drainage, and site clean-up are included or priced separately.',
      'Finally, discuss communication frequency, how variations to plans are documented before execution, and what workplace safety practices are maintained for personnel on site.',
    ],
    image: SITE_IMAGES.blockworkEngineers,
  },
];

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Company & Enquiries',
    question: 'Where is Landrocks located and how can I make a project enquiry?',
    answer:
      'Landrocks is publicly listed at OE 52A, Oyarifa East, Accra, Ghana (Postal address: P.O. Box LG 718, Accra). You can initiate a structured project enquiry using our Request a Quotation page, Contact form, or by calling +233 24 436 3996.',
  },
  {
    id: 'faq-2',
    category: 'Company & Enquiries',
    question: 'What types of construction enquiries can I submit on this website?',
    answer:
      'You can submit enquiries for residential construction, commercial construction, civil infrastructure, site preparation, foundation works, drainage works, road construction, property development, renovations, or early-stage construction project planning. Specific scope availability is confirmed directly with Landrocks management.',
  },
  {
    id: 'faq-3',
    category: 'Preparation & Permits',
    question: 'Do I need architectural drawings before requesting a quotation?',
    answer:
      'Having architectural and structural drawings helps make initial discussions more accurate. However, if you are still at the land acquisition or early concept stage, you can still submit an enquiry describing your plot location, goals, and current preparation stage.',
  },
  {
    id: 'faq-4',
    category: 'Preparation & Permits',
    question: 'Does the Project Readiness Checklist replace legal or engineering advice?',
    answer:
      'No. The interactive Project Readiness Assessment is strictly an educational planning aid to help you organise your preparation steps. Always consult qualified structural/civil engineers, surveyors, legal practitioners, and the relevant Municipal or District Assembly for official advice and permits.',
  },
  {
    id: 'faq-5',
    category: 'Costs & Timelines',
    question: 'Why does the quotation form not calculate an instant online construction price?',
    answer:
      'Every Ghanaian building site differs in soil condition, slope, accessibility, structural design, and finish choices. Providing automated instant prices without reviewing your site and drawings would be misleading. Instead, our quotation flow collects your requirements cleanly so a proper project discussion can take place.',
  },
  {
    id: 'faq-6',
    category: 'Diaspora Enquiries',
    question: 'Can Ghanaians living abroad submit construction enquiries?',
    answer:
      'Yes. Our Diaspora Enquiries page is designed as a dedicated enquiry channel for clients outside Ghana to share their country of residence, property location, project type, estimated budget range, and communication preferences.',
  },
  {
    id: 'faq-7',
    category: 'Portfolio & Imagery',
    question: 'Are the photographs on this demonstration website completed Landrocks projects?',
    answer:
      'No. In keeping with strict factual accuracy during this client demonstration, the construction photographs shown across pages and the gallery are clearly marked as illustrative Ghanaian architectural and engineering reference scenes. Genuine Landrocks project photos will only be published once supplied and approved by the company.',
  },
];
