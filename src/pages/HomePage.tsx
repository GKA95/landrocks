import { ArrowRight, Building2, Compass, Globe, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import {
  COMPANY_HIGHLIGHTS,
  PROPOSED_SERVICES,
  PROPOSED_VALUES,
  SITE_IMAGES,
} from '../data/siteData';
import { useRouter } from '../context/RouterContext';
import { ConstructionTimeline } from '../components/ConstructionTimeline';
import { HeroSlider } from '../components/HeroSlider';
import { ProjectReadinessChecklist } from '../components/ProjectReadinessChecklist';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

export function HomePage() {
  const { navigate } = useRouter();

  return (
    <div>
      {/* 1. Hero Slider */}
      <HeroSlider />

      {/* 2. Company Highlights Strip */}
      <section className="bg-[#212825] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {COMPANY_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.label}
                className={`${
                  idx > 0 ? 'lg:border-l lg:border-white/15 lg:pl-6' : ''
                }`}
              >
                <p className="font-[Montserrat] text-base font-bold text-[#D6BE9C]">
                  {item.label}
                </p>
                <p className="mt-1 text-xs text-white/75 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Company Introduction */}
      <section className="bg-[#F7F5F0] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-semibold text-[#C76B39] tracking-wider">
                  Oyarifa East, Accra, Ghana
                </p>
                <h2 className="mt-2 font-[Montserrat] text-3xl sm:text-4xl font-extrabold text-[#212825] tracking-tight leading-tight">
                  Civil Engineering & Construction Grounded in Endurance
                </h2>
                <div className="w-14 h-0.5 bg-[#C76B39] my-5" />
                <p className="text-base text-[#212825]/85 leading-relaxed">
                  {COMPANY_CONFIG.companyName} is a Ghanaian civil engineering and construction business based in {COMPANY_CONFIG.location} ({COMPANY_CONFIG.listedAddress}), with a publicly listed establishment year of {COMPANY_CONFIG.establishedYear}.
                </p>
                <p className="mt-4 text-sm sm:text-base text-[#212825]/75 leading-relaxed">
                  Inspired by natural stone, disciplined structural foundations, and resilient local infrastructure, this personalized demonstration presents a structured digital platform for residential, commercial, civil engineering, and diaspora project enquiries across Ghana.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => navigate('/about')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#212825] text-white hover:bg-[#C76B39] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    About Landrocks
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/approach')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border border-[#212825]/25 text-[#212825] hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Explore Our Approach
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col">
                <div className="relative flex-1 min-h-[320px] lg:min-h-[420px] border border-[#212825]/15 bg-white p-2">
                  <SafeImage
                    src={SITE_IMAGES.blockworkEngineers.src}
                    alt={SITE_IMAGES.blockworkEngineers.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-2.5 text-xs text-[#212825]/65">
                  {SITE_IMAGES.blockworkEngineers.caption}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Services Overview (9 Proposed Enquiry Categories) */}
      <section className="bg-white py-16 lg:py-24 border-y border-[#212825]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#C76B39] tracking-wider">
                  Proposed Project Enquiry Categories
                </p>
                <h2 className="mt-2 font-[Montserrat] text-3xl sm:text-4xl font-extrabold text-[#212825] tracking-tight">
                  Structured Construction & Infrastructure Enquiries
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#212825]/75 leading-relaxed">
                  The nine categories below represent proposed customer enquiry options presented for demonstration until confirmed directly by {COMPANY_CONFIG.companyName}.
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate('/services')}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold bg-[#212825] text-white hover:bg-[#C76B39] transition-colors cursor-pointer whitespace-nowrap self-start lg:self-auto"
              >
                View All Services
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROPOSED_SERVICES.map((service, index) => (
              <Reveal key={service.id} delayMs={index * 40}>
                <article className="group h-full flex flex-col justify-between bg-[#F7F5F0] border border-[#212825]/12 p-6 hover:border-[#C76B39] transition-colors">
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold text-[#C76B39] tabular-nums">
                      <span>{service.number}</span>
                      <span className="text-[#212825]/55 font-medium">Proposed Enquiry Option</span>
                    </div>
                    <h3 className="mt-3 font-[Montserrat] text-lg font-bold text-[#212825] group-hover:text-[#C76B39] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#212825]/75 leading-relaxed">
                      {service.shortDescription}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs text-[#212825]/80 border-t border-[#212825]/10 pt-4">
                      {service.enquiryFocus.map((point) => (
                        <li key={point} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-[#C76B39] shrink-0" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-3">
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/quote?type=${encodeURIComponent(service.quoteTypeValue)}`)
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#212825] hover:text-[#C76B39] transition-colors cursor-pointer"
                    >
                      Enquire About This Scope
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Construction Development Timeline & Before/After */}
      <section className="bg-[#F7F5F0] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-semibold text-[#C76B39] tracking-wider">
                Interactive Building Lifecycle
              </p>
              <h2 className="mt-2 font-[Montserrat] text-3xl sm:text-4xl font-extrabold text-[#212825] tracking-tight">
                How a Ghanaian Construction Project Progresses
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#212825]/75 leading-relaxed">
                Explore the seven core stages from raw land assessment through foundation works, superstructure masonry, infrastructure finishes, and completion.
              </p>
            </div>
          </Reveal>

          <ConstructionTimeline />
        </div>
      </section>

      {/* 6. Why Choose LANDROCKS? */}
      <section className="bg-[#212825] text-white py-16 lg:py-24 blueprint-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold text-[#D6BE9C] tracking-wider">
                  Proposed Core Principles
                </p>
                <h2 className="mt-2 font-[Montserrat] text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Why Choose LANDROCKS?
                </h2>
                <div className="w-14 h-0.5 bg-[#C76B39] my-5" />
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  Seven foundational commitments proposed to guide every residential, commercial, and civil infrastructure enquiry from initial site visit to final handover.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/civil-engineering')}
                    className="flex items-center justify-between px-4 py-3 bg-white/5 border border-white/15 hover:border-[#D6BE9C] text-left transition-colors cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
                      <Building2 className="w-4 h-4 text-[#C76B39]" />
                      Civil Engineering Scope
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#D6BE9C]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/diaspora')}
                    className="flex items-center justify-between px-4 py-3 bg-white/5 border border-white/15 hover:border-[#D6BE9C] text-left transition-colors cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
                      <Globe className="w-4 h-4 text-[#C76B39]" />
                      Diaspora Building Enquiries
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#D6BE9C]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/projects')}
                    className="flex items-center justify-between px-4 py-3 bg-white/5 border border-white/15 hover:border-[#D6BE9C] text-left transition-colors cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
                      <Compass className="w-4 h-4 text-[#C76B39]" />
                      Illustrative Gallery
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#D6BE9C]" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PROPOSED_VALUES.map((val) => (
                  <div
                    key={val.number}
                    className="bg-[#2a332f] border border-white/10 p-6 hover:border-[#D6BE9C]/50 transition-colors"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-[#D6BE9C] tabular-nums">
                      <ShieldCheck className="w-4 h-4 text-[#C76B39]" />
                      <span>{val.number}</span>
                    </div>
                    <h3 className="mt-3 font-[Montserrat] text-lg font-bold text-white">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/75 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Interactive Project Readiness Assessment */}
      <section className="bg-[#F7F5F0] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <ProjectReadinessChecklist compact />
          </Reveal>
        </div>
      </section>

      {/* 8. Final Call to Action */}
      <section className="bg-white border-t border-[#212825]/12 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#212825] text-white p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8 blueprint-grid">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#D6BE9C] tracking-wider">
                {COMPANY_CONFIG.listedAddress}, Accra · {COMPANY_CONFIG.postalAddress}
              </p>
              <h2 className="mt-2 font-[Montserrat] text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Let&apos;s Build Something That Lasts.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
                Whether you are preparing residential land in Oyarifa East, planning a commercial development in Accra, or organizing a build from abroad, begin a structured project conversation today.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/quote')}
                className="px-6 py-3.5 text-sm font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors cursor-pointer whitespace-nowrap"
              >
                Request a Quotation
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="px-6 py-3.5 text-sm font-semibold bg-white text-[#212825] hover:bg-[#F7F5F0] transition-colors cursor-pointer whitespace-nowrap"
              >
                Discuss Your Project
              </button>
              <a
                href={COMPANY_CONFIG.telephoneHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold border border-white/35 text-white hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#D6BE9C]" />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
