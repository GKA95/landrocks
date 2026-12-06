import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { PROPOSED_SERVICES } from '../data/siteData';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export function ServicesPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageHeader
        kicker="Proposed Project Enquiry Categories"
        title="Our Services"
        description="Structured enquiry pathways for residential building, commercial developments, foundations, earthworks, road & drainage infrastructure, and project planning across Ghana."
        currentPageLabel="Our Services"
        ctaLabel="Request a Quotation"
      />

      <section className="bg-[#F7F5F0] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 bg-white border border-[#D6BE9C] p-4 sm:p-5 mb-10 text-sm text-[#212825]">
            <Info className="w-5 h-5 text-[#C76B39] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Demonstration Scope Notice:</strong> The categories listed below are proposed project enquiry options designed for {COMPANY_CONFIG.companyName} until specific regulated engineering credentials and service scopes are confirmed by company management.
            </p>
          </div>

          <div className="space-y-8">
            {PROPOSED_SERVICES.map((service) => (
              <article
                key={service.id}
                className="bg-white border border-[#212825]/15 grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
              >
                <div className="lg:col-span-5 relative min-h-[240px]">
                  <SafeImage
                    src={service.image.src}
                    alt={service.image.alt}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs font-bold text-[#C76B39] tabular-nums">
                      <span>Category {service.number}</span>
                      <span className="text-[#212825]/55 font-medium">Proposed Enquiry Option</span>
                    </div>
                    <h2 className="mt-2 font-[Montserrat] text-2xl font-bold text-[#212825]">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-[#212825]/80 leading-relaxed">
                      {service.shortDescription}
                    </p>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#212825]/10">
                      {service.enquiryFocus.map((focus) => (
                        <div key={focus} className="flex items-start gap-2 text-xs text-[#212825]/85">
                          <CheckCircle2 className="w-4 h-4 text-[#C76B39] shrink-0 mt-0.5" />
                          <span>{focus}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#212825]/10 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/quote?type=${encodeURIComponent(service.quoteTypeValue)}`)
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors cursor-pointer"
                    >
                      Enquire for {service.title}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/project-planning')}
                      className="px-4 py-2.5 text-xs font-semibold border border-[#212825]/20 text-[#212825] hover:bg-[#F7F5F0] transition-colors cursor-pointer"
                    >
                      Check Project Readiness
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
