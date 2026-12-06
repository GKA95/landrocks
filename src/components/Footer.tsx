import { ArrowUpRight, MapPin, MessageSquare, Phone } from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_CONFIG } from '../config/company';
import { ALL_NAV_GROUPS, AppRoute } from '../config/routes';
import { PROPOSED_SERVICES } from '../data/siteData';
import { useRouter } from '../context/RouterContext';
import { Logo } from './Logo';

export function Footer() {
  const { navigate } = useRouter();
  const currentYear = new Date().getFullYear();

  const go = (route: AppRoute) => {
    navigate(route);
  };

  return (
    <footer className="bg-[#212825] text-white border-t border-white/10 pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Verified Corporate Details */}
          <div className="lg:col-span-4 space-y-5">
            <Logo variant="light" />
            <p className="text-sm text-[#D6BE9C] font-medium">
              {COMPANY_CONFIG.proposedSlogan}
            </p>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {COMPANY_CONFIG.companyName} is a Ghanaian civil engineering and construction business based in{' '}
              {COMPANY_CONFIG.location} (listed establishment year: {COMPANY_CONFIG.establishedYear}, GhanaYello).
            </p>

            <div className="space-y-2.5 pt-2 text-sm text-white/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C76B39] shrink-0 mt-0.5" />
                <div>
                  <p>{COMPANY_CONFIG.listedAddress}, Accra, Ghana</p>
                  <p className="text-white/65 text-xs">{COMPANY_CONFIG.postalAddress}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C76B39] shrink-0" />
                <a
                  href={COMPANY_CONFIG.telephoneHref}
                  className="hover:text-[#D6BE9C] transition-colors font-medium tabular-nums"
                >
                  {COMPANY_CONFIG.telephoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#C76B39] shrink-0" />
                <a
                  href={buildWhatsAppUrl(`Hello ${COMPANY_CONFIG.brandName}, I would like to make a project enquiry.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D6BE9C] transition-colors font-medium"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => go('/quote')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors cursor-pointer whitespace-nowrap"
              >
                Request a Quotation
              </button>
            </div>
          </div>

          {/* Navigation Groups */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            {ALL_NAV_GROUPS.slice(0, 2).map((group) => (
              <div key={group.title}>
                <h3 className="text-xs font-bold tracking-wider text-[#D6BE9C] mb-4">
                  {group.title}
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {group.links.map((link) => (
                    <li key={link.path}>
                      <a
                        href={link.path}
                        onClick={(e) => {
                          e.preventDefault();
                          go(link.path);
                        }}
                        className="text-white/75 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 pt-2">
              <h3 className="text-xs font-bold tracking-wider text-[#D6BE9C] mb-3">
                {ALL_NAV_GROUPS[2].title}
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {ALL_NAV_GROUPS[2].links.map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      onClick={(e) => {
                        e.preventDefault();
                        go(link.path);
                      }}
                      className="text-white/75 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Proposed Enquiry Categories */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold tracking-wider text-[#D6BE9C] mb-4">
              Proposed Project Enquiry Categories
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              {PROPOSED_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`/quote?type=${encodeURIComponent(service.quoteTypeValue)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/quote?type=${encodeURIComponent(service.quoteTypeValue)}`);
                    }}
                    className="text-white/75 hover:text-[#D6BE9C] transition-colors block py-0.5"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-xs text-white/55 mt-4 leading-relaxed">
              Enquiry categories and illustrative photographs are presented for demonstration pending confirmation by {COMPANY_CONFIG.companyName}.
            </p>
          </div>
        </div>

        {/* Bottom Legal & Developer Attribution Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {currentYear} {COMPANY_CONFIG.companyName}. All rights reserved.</span>
            <span aria-hidden="true">·</span>
            <a
              href={COMPANY_CONFIG.businessReferenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white inline-flex items-center gap-1 transition-colors"
            >
              GhanaYello Listing
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          <div>
            <span>Designed and Developed by </span>
            <a
              href={COMPANY_CONFIG.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D6BE9C] hover:text-white font-medium inline-flex items-center gap-1 transition-colors"
            >
              {COMPANY_CONFIG.developerName}
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
