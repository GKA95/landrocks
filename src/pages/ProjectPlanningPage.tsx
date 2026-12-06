import { ConstructionTimeline } from '../components/ConstructionTimeline';
import { PageHeader } from '../components/PageHeader';
import { ProjectReadinessChecklist } from '../components/ProjectReadinessChecklist';

export function ProjectPlanningPage() {
  return (
    <div>
      <PageHeader
        kicker="Pre-Construction Preparation"
        title="Project Planning & Readiness"
        description="Evaluate your land documentation, drawings, budget, and approvals before commencing construction, and explore the typical seven-stage Ghanaian building sequence."
        currentPageLabel="Project Planning"
        ctaLabel="Proceed to Quotation Form"
      />

      <section className="bg-[#F7F5F0] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <ProjectReadinessChecklist />

          <div>
            <div className="max-w-3xl mb-8">
              <p className="text-xs font-semibold text-[#C76B39] tracking-wider">
                Typical Lifecycle Visualization
              </p>
              <h2 className="mt-2 font-[Montserrat] text-2xl sm:text-3xl font-bold text-[#212825]">
                Interactive Construction Development Timeline
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#212825]/75 leading-relaxed">
                Step through each construction phase to understand what happens on site from raw plot assessment to completion and handover.
              </p>
            </div>
            <ConstructionTimeline />
          </div>
        </div>
      </section>
    </div>
  );
}
