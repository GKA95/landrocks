import { ArrowRight, ExternalLink, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { PROPOSED_VALUES, SITE_IMAGES } from '../data/siteData';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageHeader
        kicker="Company Profile"
        title="About Landrocks"
        description="A Ghanaian civil engineering and construction business based in Oyarifa East, Accra, with a publicly listed establishment year of 2006."
        currentPageLabel="About Us"
        ctaLabel="Request a Quotation"
      />

      <section className="bg-[#F7F5F0] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-[Montserrat] text-2xl sm:text-3xl font-bold text-[#212825]">
              Rooted in Oyarifa East, Accra
            </h2>
            <p className="text-base text-[#212825]/85 leading-relaxed">
              According to its public business directory listing on GhanaYello,{' '}
              <strong>{COMPANY_CONFIG.companyName}</strong> ({COMPANY_CONFIG.brandName}) was established in{' '}
              <strong>{COMPANY_CONFIG.establishedYear}</strong> and operates in the{' '}
              <strong>{COMPANY_CONFIG.industry.toLowerCase()}</strong> sector from{' '}
              <strong>{COMPANY_CONFIG.listedAddress}</strong>, Accra, Ghana.
            </p>
            <p className="text-sm sm:text-base text-[#212825]/75 leading-relaxed">
              Oyarifa East sits along one of Greater Accra&apos;s fastest-growing residential and peri-urban corridors at the foot of the Aburi hills. This corporate website demonstration—designed and developed by {COMPANY_CONFIG.developerName}—gives Landrocks a clear, structured digital presence for receiving residential, commercial, civil engineering, and diaspora enquiries.
            </p>

            <div className="bg-white border border-[#212825]/15 p-6 space-y-3">
              <h3 className="font-[Montserrat] text-base font-bold text-[#212825]">
                Verified Public Business Reference
              </h3>
              <div className="space-y-2 text-sm text-[#212825]/85">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C76B39] shrink-0 mt-0.5" />
                  <span>
                    {COMPANY_CONFIG.listedAddress}, Accra, Ghana · {COMPANY_CONFIG.postalAddress}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#C76B39] shrink-0" />
                  <a href={COMPANY_CONFIG.telephoneHref} className="font-semibold hover:text-[#C76B39]">
                    {COMPANY_CONFIG.telephoneDisplay}
                  </a>
                </p>
              </div>
              <a
                href={COMPANY_CONFIG.businessReferenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C76B39] hover:underline pt-1"
              >
                View GhanaYello Public Business Reference
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 min-h-[320px] bg-white p-2 border border-[#212825]/15">
              <SafeImage
                src={SITE_IMAGES.commercialSite.src}
                alt={SITE_IMAGES.commercialSite.alt}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#212825]/65">
              {SITE_IMAGES.commercialSite.caption}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20 border-t border-[#212825]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#C76B39] tracking-wider">
              Proposed Standards & Values
            </p>
            <h2 className="mt-2 font-[Montserrat] text-2xl sm:text-3xl font-bold text-[#212825]">
              What Solid Foundations Mean to Us
            </h2>
            <p className="mt-2 text-sm text-[#212825]/75 leading-relaxed">
              These core principles reflect our commitment to factual integrity—without fabricated awards, invented employee counts, or unverified claims.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROPOSED_VALUES.map((val) => (
              <div key={val.number} className="bg-[#F7F5F0] border border-[#212825]/12 p-6">
                <div className="flex items-center gap-2 text-xs font-bold text-[#C76B39]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{val.number}</span>
                </div>
                <h3 className="mt-3 font-[Montserrat] text-lg font-bold text-[#212825]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm text-[#212825]/75 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#212825] text-white hover:bg-[#C76B39] transition-colors cursor-pointer"
            >
              Explore Proposed Services
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold border border-[#212825]/25 text-[#212825] hover:bg-[#F7F5F0] transition-colors cursor-pointer"
            >
              Contact Oyarifa East Office
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
