import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SITE_IMAGES } from '../data/siteData';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

const APPROACH_PILLARS = [
  {
    step: '01',
    title: 'Site Understanding Before Mobilisation',
    summary:
      'Every Ghanaian plot presents distinct soil, slope, access, and drainage realities. We encourage physical site assessment, boundary verification, and clear review of architectural and structural drawings before breaking ground.',
    points: [
      'Reviewing site plans and physical boundary markers',
      'Observing natural drainage paths and ground elevation',
      'Checking heavy vehicle delivery access',
    ],
  },
  {
    step: '02',
    title: 'Substructure & Structural Discipline',
    summary:
      'Long-term building resilience depends on unseen structural work—accurate trench excavation, concrete blinding, clean steel reinforcement with proper cover, and unhurried concrete curing.',
    points: [
      'Alignment with qualified structural engineering drawings',
      'Reinforcement spacing, tying, and concrete cover checks',
      'Consistent moisture curing for foundations, columns, and slabs',
    ],
  },
  {
    step: '03',
    title: 'Safety-Conscious Site Practice',
    summary:
      'Disciplined site organisation protects workers, visitors, and adjacent properties—incorporating personal protective equipment (PPE), tidy material storage, and clear perimeter demarcation.',
    points: [
      'Appropriate protective helmets, vests, gloves, and boots on active works',
      'Organized stacking of blocks, timber, and reinforcement steel',
      'Controlled excavation edge protection',
    ],
  },
  {
    step: '04',
    title: 'Transparent Milestone Communication',
    summary:
      'Whether you reside in Accra or abroad in the diaspora, clarity over what is happening at each stage reduces stress and avoids misunderstandings.',
    points: [
      'Structured stage breakdowns from substructure to handover',
      'Clear written enquiry summaries before work commences',
      'Progress documentation aligned with build milestones',
    ],
  },
];

export function OurApproachPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageHeader
        kicker="Methodology & Workmanship Philosophy"
        title="Our Approach"
        description="A disciplined, stage-by-stage approach focused on strong foundations, site safety awareness, and transparent communication from initial enquiry to handover."
        currentPageLabel="Our Approach"
        ctaLabel="Start Your Project Enquiry"
      />

      <section className="bg-[#F7F5F0] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 space-y-6">
              {APPROACH_PILLARS.map((pillar) => (
                <div
                  key={pillar.step}
                  className="bg-white border border-[#212825]/15 p-6 sm:p-8"
                >
                  <span className="text-xs font-bold text-[#C76B39] tabular-nums">
                    Principle {pillar.step}
                  </span>
                  <h2 className="mt-1.5 font-[Montserrat] text-xl sm:text-2xl font-bold text-[#212825]">
                    {pillar.title}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-[#212825]/80 leading-relaxed">
                    {pillar.summary}
                  </p>
                  <ul className="mt-4 space-y-2 pt-4 border-t border-[#212825]/10">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#212825]/85">
                        <CheckCircle2 className="w-4 h-4 text-[#C76B39] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-white border border-[#212825]/15 p-2">
                <div className="aspect-[4/3]">
                  <SafeImage
                    src={SITE_IMAGES.foundationRebar.src}
                    alt={SITE_IMAGES.foundationRebar.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="p-3 text-xs text-[#212825]/70">
                  {SITE_IMAGES.foundationRebar.caption}
                </p>
              </div>

              <div className="bg-[#212825] text-white p-6 sm:p-8 blueprint-grid">
                <h3 className="font-[Montserrat] text-xl font-bold">
                  Prepare Before You Build
                </h3>
                <p className="mt-2.5 text-sm text-white/80 leading-relaxed">
                  Use our interactive Project Readiness Assessment to check whether your land documentation, architectural drawings, engineering discussions, and permits are in place.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/project-planning')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors cursor-pointer"
                  >
                    Open Project Planning
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/resources')}
                    className="px-5 py-3 text-xs font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Construction Guides
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
