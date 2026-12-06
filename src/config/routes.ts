export type AppRoute =
  | '/'
  | '/about'
  | '/services'
  | '/civil-engineering'
  | '/projects'
  | '/approach'
  | '/project-planning'
  | '/diaspora'
  | '/resources'
  | '/faq'
  | '/quote'
  | '/contact'
  | '/privacy';

export interface RouteMeta {
  path: AppRoute;
  label: string;
  seoTitle: string;
  seoDescription: string;
}

export const ROUTES_META: Record<AppRoute, RouteMeta> = {
  '/': {
    path: '/',
    label: 'Home',
    seoTitle: 'Landrocks | Civil Engineering and Construction in Ghana',
    seoDescription:
      'Explore civil engineering and construction enquiries in Oyarifa East, Accra, Ghana with Landrocks. Solid Foundations. Sustainable Progress.',
  },
  '/about': {
    path: '/about',
    label: 'About Us',
    seoTitle: 'About Us | Landrocks Civil Engineering & Construction Ghana',
    seoDescription:
      'Learn about Landrocks, a Ghanaian civil engineering and construction business based in Oyarifa East, Accra, with a listed establishment year of 2006.',
  },
  '/services': {
    path: '/services',
    label: 'Our Services',
    seoTitle: 'Our Services | Landrocks Construction Enquiries Ghana',
    seoDescription:
      'Explore proposed civil engineering, residential, commercial, foundation, earthworks, road, drainage, and property development enquiry categories.',
  },
  '/civil-engineering': {
    path: '/civil-engineering',
    label: 'Civil Engineering',
    seoTitle: 'Civil Engineering | Landrocks Infrastructure Enquiries Ghana',
    seoDescription:
      'Site development, earthworks, foundations, concrete structures, road and drainage infrastructure enquiries in Accra and across Ghana.',
  },
  '/projects': {
    path: '/projects',
    label: 'Projects and Gallery',
    seoTitle: 'Projects and Gallery | Landrocks Ghana Construction Reference',
    seoDescription:
      'Browse illustrative Ghanaian residential, commercial, foundation, and civil infrastructure gallery scenes and pending company portfolio showcase.',
  },
  '/approach': {
    path: '/approach',
    label: 'Our Approach',
    seoTitle: 'Our Approach | Landrocks Construction Principles Ghana',
    seoDescription:
      'Discover how Landrocks proposes structured project assessment, foundation integrity, and clear communication for building projects in Ghana.',
  },
  '/project-planning': {
    path: '/project-planning',
    label: 'Project Planning',
    seoTitle: 'Project Planning & Readiness | Landrocks Ghana',
    seoDescription:
      'Assess your land documentation, drawings, permits, and construction readiness in Ghana with our interactive readiness checklist and stage timeline.',
  },
  '/diaspora': {
    path: '/diaspora',
    label: 'Diaspora Enquiries',
    seoTitle: 'Diaspora Enquiries | Build Your Future in Ghana with Landrocks',
    seoDescription:
      'Dedicated project enquiry channel for Ghanaians living abroad planning residential, commercial, or property development projects in Ghana.',
  },
  '/resources': {
    path: '/resources',
    label: 'Construction Resources',
    seoTitle: 'Construction Resources & Guides | Landrocks Ghana',
    seoDescription:
      'Educational guides on preparing land, understanding foundations, budgeting, and planning building projects in Ghana.',
  },
  '/faq': {
    path: '/faq',
    label: 'Frequently Asked Questions',
    seoTitle: 'FAQs | Landrocks Civil Engineering & Construction Ghana',
    seoDescription:
      'Answers to common customer questions about building enquiries, project readiness, diaspora planning, and requesting a quotation in Ghana.',
  },
  '/quote': {
    path: '/quote',
    label: 'Request a Quotation',
    seoTitle: 'Request a Quotation | Landrocks Construction Ghana',
    seoDescription:
      'Submit a structured project enquiry for residential, commercial, foundation, or civil infrastructure construction in Accra and across Ghana.',
  },
  '/contact': {
    path: '/contact',
    label: 'Contact Us',
    seoTitle: 'Contact Us | Landrocks Oyarifa East, Accra, Ghana',
    seoDescription:
      'Contact Landrocks at OE 52A, Oyarifa East, Accra, Ghana (P.O. Box LG 718) or call +233 24 436 3996 for project enquiries.',
  },
  '/privacy': {
    path: '/privacy',
    label: 'Privacy Policy',
    seoTitle: 'Privacy Policy | Landrocks Corporate Website',
    seoDescription:
      'How Landrocks handles demonstration enquiry previews, non-sensitive browser checklist storage, and voluntary contact information.',
  },
};

export const ALL_NAV_GROUPS = [
  {
    title: 'Company',
    links: [
      { label: 'Home', path: '/' as AppRoute },
      { label: 'About Us', path: '/about' as AppRoute },
      { label: 'Our Approach', path: '/approach' as AppRoute },
      { label: 'Contact Us', path: '/contact' as AppRoute },
      { label: 'Privacy Policy', path: '/privacy' as AppRoute },
    ],
  },
  {
    title: 'Capabilities',
    links: [
      { label: 'Our Services', path: '/services' as AppRoute },
      { label: 'Civil Engineering', path: '/civil-engineering' as AppRoute },
      { label: 'Projects and Gallery', path: '/projects' as AppRoute },
    ],
  },
  {
    title: 'Planning & Guides',
    links: [
      { label: 'Project Planning', path: '/project-planning' as AppRoute },
      { label: 'Diaspora Enquiries', path: '/diaspora' as AppRoute },
      { label: 'Construction Resources', path: '/resources' as AppRoute },
      { label: 'Frequently Asked Questions', path: '/faq' as AppRoute },
      { label: 'Request a Quotation', path: '/quote' as AppRoute },
    ],
  },
];
