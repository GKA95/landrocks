import { useEffect, useState } from 'react';
import { ArrowUp, FileText, MessageSquare, Phone } from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_CONFIG } from '../config/company';
import { useRouter } from '../context/RouterContext';

export function FloatingControls() {
  const { navigate } = useRouter();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const quickWhatsAppHref = buildWhatsAppUrl(
    `Hello ${COMPANY_CONFIG.brandName}, I would like to make a civil engineering / construction project enquiry.`
  );

  return (
    <>
      {/* Desktop Floating Controls */}
      <div className="hidden lg:flex fixed bottom-6 right-6 z-30 flex-col items-end gap-3">
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-11 h-11 flex items-center justify-center bg-[#212825] text-white border border-white/15 shadow-lg hover:bg-[#2f3834] transition-colors cursor-pointer"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <a
          href={quickWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-4 py-3 bg-[#212825] text-white border border-[#D6BE9C]/35 shadow-xl hover:bg-[#C76B39] hover:border-[#C76B39] transition-colors whitespace-nowrap"
          aria-label="WhatsApp Enquiry"
        >
          <MessageSquare className="w-4 h-4 text-[#D6BE9C]" />
          <span className="text-xs font-semibold tracking-wide">
            WhatsApp
          </span>
        </a>
      </div>

      {/* Mobile Bottom Navigation Bar (Compact 56px height to respect 15% mobile sticky cap) */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#212825] text-white border-t border-white/15 grid grid-cols-3"
        aria-label="Mobile Quick Actions"
      >
        <a
          href={COMPANY_CONFIG.telephoneHref}
          className="flex items-center justify-center gap-1.5 text-xs font-semibold hover:bg-white/5 transition-colors border-r border-white/10"
        >
          <Phone className="w-4 h-4 text-[#D6BE9C]" />
          <span>Call</span>
        </a>

        <a
          href={quickWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-xs font-semibold hover:bg-white/5 transition-colors border-r border-white/10"
        >
          <MessageSquare className="w-4 h-4 text-[#D6BE9C]" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => navigate('/quote')}
          className="flex items-center justify-center gap-1.5 text-xs font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          <span>Get a Quote</span>
        </button>
      </nav>
    </>
  );
}
