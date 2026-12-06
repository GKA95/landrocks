import { ArrowRight, CheckCircle2, Info, Phone } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { CIVIL_ENGINEERING_CATEGORIES, SITE_IMAGES } from '../data/siteData';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export function CivilEngineeringPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageHeader
        kicker="Infrastructure & Substructure Enquiries"
        title="Civil Engineering"
        description="Explore proposed civil engineering enquiry categories covering site development, earthworks, foundations, concrete structures, roadworks, and drainage infrastructure."
        currentPageLabel="Civil Engineering"
        ctaLabel="Submit Civil Engineering Enquiry"
        ctaRoute="/quote"
      />

      {/* Technical Cross-Section & Visual Overview */}
      <section className="bg-white py-14 lg:py-20 border-b border-[#212825]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold text-[#C76B39] tracking-wider">
              Ground-to-Structure Discipline
            </p>
            <h2 className="font-[Montserrat] text-2xl sm:text-3xl font-bold text-[#212825]">
              Reliable Structures Begin Below Ground Level
            </h2>
            <p className="text-sm sm:text-base text-[#212825]/80 leading-relaxed">
              Civil engineering works shape how water drains, how earth is stabilized, and how loads transfer safely into Ghanaian soils. From residential plots in Oyarifa East to commercial access corridors in Greater Accra, careful ground preparation protects long-term durability.
            </p>
            <div className="flex items-start gap-3 bg-[#F7F5F0] border border-[#D6BE9C] p-4 text-xs text-[#212825]/85">
              <Info className="w-4 h-4 text-[#C76B39] shrink-0 mt-0.5" />
              <p>
                Categories on this page are presented as proposed customer enquiry topics. Specific engineering sign-offs, geotechnical tests, and statutory permits should always be coordinated with appropriately licensed professionals.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/quote?type=Civil%20infrastructure')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors cursor-pointer"
              >
                Request Civil Works Quote
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={COMPANY_CONFIG.telephoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border border-[#212825]/25 text-[#212825] hover:bg-[#F7F5F0] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C76B39]" />
                {COMPANY_CONFIG.telephoneDisplay}
              </a>
            </div>
          </div>

          {/* Clean Architectural Cross-Section Technical Illustration */}
          <div className="lg:col-span-6 bg-[#212825] text-white p-6 sm:p-8 border border-[#212825] blueprint-grid">
            <p className="text-xs font-semibold text-[#D6BE9C] mb-3">
              Conceptual Civil & Structural Load Path Diagram (Educational Illustration)
            </p>
            <svg
              viewBox="0 0 640 320"
              className="w-full h-auto"
              role="img"
              aria-label="Conceptual architectural cross-section showing storm drain, compacted sub-base, foundation footing, steel reinforcement column, and floor slab"
            >
              {/* Sky / Upper Blueprint */}
              <line x1="20" y1="210" x2="620" y2="210" stroke="#D6BE9C" strokeWidth="2" strokeDasharray="6 4" />
              <text x="24" y="202" fill="#D6BE9C" fontSize="11" fontFamily="Inter, sans-serif">
                Natural Ground &amp; Finished Compound Level
              </text>

              {/* Soil Strata */}
              <rect x="20" y="210" width="600" height="90" fill="#2b332f" />
              <text x="36" y="282" fill="#D6BE9C" fillOpacity="0.65" fontSize="11" fontFamily="Inter, sans-serif">
                Compacted Laterite Subgrade &amp; Bearing Soil
              </text>

              {/* Storm Drain Channel (Left) */}
              <path d="M55 210 L55 255 L115 255 L115 210" fill="none" stroke="#C76B39" strokeWidth="6" />
              <text x="45" y="182" fill="#FFFFFF" fontSize="11" fontFamily="Inter, sans-serif">
                Storm Drain
              </text>

              {/* Road / Paving Layer */}
              <rect x="135" y="198" width="125" height="12" fill="#D6BE9C" />
              <text x="142" y="182" fill="#FFFFFF" fontSize="11" fontFamily="Inter, sans-serif">
                Paved Access
              </text>

              {/* Pad Footing & Column */}
              <rect x="305" y="250" width="110" height="24" fill="#C76B39" />
              <rect x="342" y="90" width="36" height="160" fill="#FFFFFF" fillOpacity="0.9" />
              <line x1="352" y1="95" x2="352" y2="264" stroke="#212825" strokeWidth="2" />
              <line x1="368" y1="95" x2="368" y2="264" stroke="#212825" strokeWidth="2" />

              {/* Suspended Slab & Beam */}
              <rect x="290" y="72" width="280" height="20" fill="#D6BE9C" />
              <rect x="510" y="92" width="36" height="158" fill="#FFFFFF" fillOpacity="0.9" />
              <rect x="473" y="250" width="110" height="24" fill="#C76B39" />

              {/* Labels */}
              <text x="348" y="58" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="Montserrat, sans-serif">
                Reinforced Concrete Frame &amp; Footings
              </text>
            </svg>
            <p className="mt-3 text-xs text-white/70">
              Diagram illustrates typical relationships between drainage channels, compacted access surfaces, reinforced concrete columns, and substructure footings.
            </p>
          </div>
        </div>
      </section>

      {/* 8 Civil Engineering Enquiry Categories */}
      <section className="bg-[#F7F5F0] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#C76B39] tracking-wider">
              Eight Proposed Civil Enquiry Areas
            </p>
            <h2 className="mt-2 font-[Montserrat] text-2xl sm:text-3xl font-bold text-[#212825]">
              Civil Engineering & Infrastructure Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CIVIL_ENGINEERING_CATEGORIES.map((cat) => (
              <article
                key={cat.id}
                className="bg-white border border-[#212825]/15 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="aspect-[16/9] relative">
                    <SafeImage
                      src={cat.image.src}
                      alt={cat.image.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between text-xs font-bold text-[#C76B39] tabular-nums">
                      <span>{cat.number}</span>
                      <span className="text-[#212825]/55 font-medium">Proposed Enquiry Area</span>
                    </div>
                    <h3 className="mt-2 font-[Montserrat] text-xl font-bold text-[#212825]">
                      {cat.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#212825]/80 leading-relaxed">
                      {cat.description}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-[#212825]/10 pt-4">
                      {cat.considerations.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-[#212825]/85">
                          <CheckCircle2 className="w-4 h-4 text-[#C76B39] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6">
                  <button
                    type="button"
                    onClick={() => navigate(`/quote?type=Civil%20infrastructure`)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold bg-[#212825] text-white hover:bg-[#C76B39] transition-colors cursor-pointer"
                  >
                    Discuss {cat.title}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 bg-[#212825] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-[Montserrat] text-xl sm:text-2xl font-bold">
                Have Engineering Drawings or a Site Plot Ready?
              </h3>
              <p className="mt-2 text-sm text-white/80 max-w-2xl">
                Share your plot location, scope requirements, and current readiness stage to prepare an organized enquiry for Landrocks.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/quote?type=Civil%20infrastructure')}
                className="px-5 py-3 text-sm font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors cursor-pointer whitespace-nowrap"
              >
                Request a Quotation
              </button>
              <button
                type="button"
                onClick={() => navigate('/project-planning')}
                className="px-5 py-3 text-sm font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                Readiness Checklist
              </button>
            </div>
          </div>

          <p className="mt-4 text-xs text-[#212825]/60">
            Photographs shown above ({SITE_IMAGES.infrastructureEarthworks.caption}) are educational illustrations of Ghanaian civil construction contexts.
          </p>
        </div>
      </section>
    </div>
  );
}
