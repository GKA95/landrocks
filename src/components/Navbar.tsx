import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { ALL_NAV_GROUPS, AppRoute } from '../config/routes';
import { useRouter } from '../context/RouterContext';
import { Logo } from './Logo';

interface DropdownGroup {
  id: string;
  label: string;
  defaultRoute: AppRoute;
  items: { label: string; route: AppRoute; description: string }[];
}

const DESKTOP_MENUS: DropdownGroup[] = [
  {
    id: 'about',
    label: 'Company',
    defaultRoute: '/about',
    items: [
      { label: 'About Us', route: '/about', description: 'Background, Oyarifa East base & heritage' },
      { label: 'Our Approach', route: '/approach', description: 'Structured site & construction methodology' },
      { label: 'Privacy Policy', route: '/privacy', description: 'Demonstration data & browser storage policy' },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    defaultRoute: '/services',
    items: [
      { label: 'Our Services', route: '/services', description: 'Nine proposed project enquiry categories' },
      { label: 'Civil Engineering', route: '/civil-engineering', description: 'Earthworks, foundations, roads & drainage' },
    ],
  },
  {
    id: 'planning',
    label: 'Planning',
    defaultRoute: '/project-planning',
    items: [
      { label: 'Project Planning', route: '/project-planning', description: 'Readiness checklist & development stages' },
      { label: 'Diaspora Enquiries', route: '/diaspora', description: 'Building in Ghana from abroad' },
      { label: 'Construction Resources', route: '/resources', description: 'Practical Ghanaian building guides' },
      { label: 'FAQs', route: '/faq', description: 'Common enquiry & preparation questions' },
    ],
  },
];

export function Navbar() {
  const { currentRoute, navigate } = useRouter();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleLinkClick = (route: AppRoute) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    navigate(route);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#212825]/12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C76B39] whitespace-nowrap shrink-0"
          aria-label="LANDROCKS Home"
        >
          <Logo variant="dark" />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#212825]/80"
          aria-label="Primary Navigation"
        >
          {DESKTOP_MENUS.map((menu) => {
            const isGroupActive = menu.items.some((item) => item.route === currentRoute);
            const isOpen = openDropdown === menu.id;
            return (
              <div key={menu.id} className="relative">
                <button
                  type="button"
                  onClick={() => setOpenDropdown(isOpen ? null : menu.id)}
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer hover:text-[#C76B39] ${
                    isGroupActive ? 'text-[#C76B39] font-semibold' : ''
                  }`}
                >
                  <span>{menu.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full mt-2 w-72 bg-white border border-[#212825]/15 shadow-xl py-2 z-50">
                    {menu.items.map((item) => (
                      <a
                        key={item.route}
                        href={item.route}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(item.route);
                        }}
                        className={`block px-4 py-2.5 transition-colors hover:bg-[#F7F5F0] ${
                          currentRoute === item.route ? 'bg-[#F7F5F0]' : ''
                        }`}
                      >
                        <span className="block text-sm font-semibold text-[#212825]">
                          {item.label}
                        </span>
                        <span className="block text-xs text-[#212825]/65 mt-0.5">
                          {item.description}
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/projects');
            }}
            className={`py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#C76B39] ${
              currentRoute === '/projects' ? 'text-[#C76B39] font-semibold' : ''
            }`}
          >
            Projects
          </a>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className={`py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#C76B39] ${
              currentRoute === '/contact' ? 'text-[#C76B39] font-semibold' : ''
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/quote"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/quote');
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors whitespace-nowrap shrink-0"
          >
            Request a Quotation
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#212825] border border-[#212825]/15 hover:bg-[#F7F5F0] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Full Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-14 bg-white border-t border-[#212825]/12 overflow-y-auto z-50 px-5 py-6">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#212825]/10">
              <a
                href={COMPANY_CONFIG.telephoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#212825]"
              >
                <Phone className="w-4 h-4 text-[#C76B39]" />
                {COMPANY_CONFIG.telephoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => handleLinkClick('/quote')}
                className="px-4 py-2.5 text-xs font-semibold bg-[#C76B39] text-white whitespace-nowrap cursor-pointer"
              >
                Request a Quotation
              </button>
            </div>

            {ALL_NAV_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-xs font-semibold text-[#212825]/55 tracking-wider mb-2">
                  {group.title}
                </h3>
                <ul className="space-y-1">
                  {group.links.map((link) => (
                    <li key={link.path}>
                      <a
                        href={link.path}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(link.path);
                        }}
                        className={`block py-2.5 px-3 text-sm font-medium transition-colors ${
                          currentRoute === link.path
                            ? 'bg-[#F7F5F0] text-[#C76B39] font-semibold'
                            : 'text-[#212825] hover:bg-[#F7F5F0]'
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
