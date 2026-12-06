export const COMPANY_CONFIG = {
  companyName: 'Landrocks',
  brandName: 'LANDROCKS',
  establishedYear: 2006,
  establishedSource: 'listed on GhanaYello',
  industry: 'Civil engineering and construction',
  location: 'Oyarifa East, Accra, Ghana',
  listedAddress: 'OE 52A, Oyarifa East',
  postalAddress: 'P.O. Box LG 718, Accra',
  telephoneDisplay: '+233 24 436 3996',
  telephoneHref: 'tel:+233244363996',
  provisionalWhatsAppNumber: '233244363996',
  provisionalWhatsAppDisplay: '+233 24 436 3996',
  whatsAppDirectUrl: 'https://wa.me/233244363996',
  proposedSlogan: 'Solid Foundations. Sustainable Progress.',
  businessReferenceUrl: 'https://www.ghanayello.com/company/39213/LANDROCKS',
  mapsAreaSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Oyarifa+East+Accra+Ghana',
  developerName: 'NexaFlow Technologies',
  developerUrl: 'https://nexaflow-technologies.vercel.app/',
  // Toggle to false in production once Landrocks confirms indexing and full launch.
  isDemoMode: true,
} as const;

export function buildWhatsAppUrl(message?: string): string {
  if (!message || !message.trim()) {
    return COMPANY_CONFIG.whatsAppDirectUrl;
  }
  const encoded = encodeURIComponent(message);
  return `${COMPANY_CONFIG.whatsAppDirectUrl}?text=${encoded}`;
}
