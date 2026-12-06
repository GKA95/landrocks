import React, { createContext, useCallback, useContext, useState } from 'react';
import { buildWhatsAppUrl, COMPANY_CONFIG } from '../config/company';
import { Check, Copy, ExternalLink, MessageSquare, ShieldAlert, X } from 'lucide-react';

interface WhatsAppContextValue {
  openWhatsAppEnquiry: (message: string, title?: string) => void;
}

const WhatsAppContext = createContext<WhatsAppContextValue | null>(null);

export function WhatsAppProvider({ children }: { children: React.ReactNode }) {
  const [modalState, setModalState] = useState<{
    open: boolean;
    title: string;
    message: string;
  }>({
    open: false,
    title: 'WhatsApp Enquiry Preview',
    message: '',
  });
  const [copied, setCopied] = useState(false);

  const openWhatsAppEnquiry = useCallback(
    (message: string, title = 'WhatsApp Enquiry Preview') => {
      if (!COMPANY_CONFIG.isDemoMode) {
        // Production mode: explicit continuation prompt or direct launch
        setModalState({ open: true, title, message });
      } else {
        setModalState({ open: true, title, message });
      }
      setCopied(false);
    },
    []
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(modalState.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <WhatsAppContext.Provider value={{ openWhatsAppEnquiry }}>
      {children}

      {modalState.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-preview-title"
        >
          <div className="w-full max-w-xl bg-white border border-[#212825]/15 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between bg-[#212825] px-6 py-4 text-white">
              <div className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-[#C76B39]" />
                <h2 id="whatsapp-preview-title" className="text-base font-bold tracking-tight">
                  {modalState.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalState((s) => ({ ...s, open: false }))}
                className="p-1.5 text-white/70 hover:text-white transition-colors cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-start gap-3 bg-[#F7F5F0] border border-[#D6BE9C] p-4 text-sm text-[#212825]">
                <ShieldAlert className="w-5 h-5 text-[#C76B39] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">WhatsApp Inquiry</p>
                  <p className="text-xs text-[#212825]/80 mt-1 leading-relaxed">
                    Review your formatted inquiry below, copy it, or tap <strong>Open in WhatsApp</strong> to send your inquiry directly.
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#212825]/70 mb-1.5">
                  Formatted Enquiry Message
                </label>
                <pre className="whitespace-pre-wrap break-words font-sans text-sm bg-[#F7F5F0] border border-[#212825]/15 p-4 text-[#212825] max-h-64 overflow-y-auto leading-relaxed">
                  {modalState.message}
                </pre>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#212825]/10">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#212825] text-white hover:bg-[#212825]/90 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? <Check className="w-4 h-4 text-[#D6BE9C]" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied Enquiry' : 'Copy Enquiry'}
                </button>

                <a
                  href={buildWhatsAppUrl(modalState.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors whitespace-nowrap"
                >
                  Open in WhatsApp
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </WhatsAppContext.Provider>
  );
}

export function useWhatsApp() {
  const ctx = useContext(WhatsAppContext);
  if (!ctx) {
    throw new Error('useWhatsApp must be used inside WhatsAppProvider');
  }
  return ctx;
}
