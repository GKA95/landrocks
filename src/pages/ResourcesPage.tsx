import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, X } from 'lucide-react';
import { CONSTRUCTION_RESOURCES, ResourceArticle } from '../data/siteData';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export function ResourcesPage() {
  const { navigate } = useRouter();
  const [activeArticle, setActiveArticle] = useState<ResourceArticle | null>(null);

  return (
    <div>
      <PageHeader
        kicker="Educational Construction Guides"
        title="Construction Resources"
        description="Practical informational guides covering land preparation, foundations, construction stages, budgeting, property development, diaspora planning, and contractor due diligence in Ghana."
        currentPageLabel="Construction Resources"
        ctaLabel="Open Project Readiness Tool"
        ctaRoute="/project-planning"
      />

      <section className="bg-[#F7F5F0] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONSTRUCTION_RESOURCES.map((article) => (
              <article
                key={article.id}
                className="bg-white border border-[#212825]/15 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="aspect-[16/10] relative">
                    <SafeImage
                      src={article.image.src}
                      alt={article.image.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#212825]/60">
                      <span className="font-semibold text-[#C76B39]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="mt-2 font-[Montserrat] text-lg font-bold text-[#212825]">
                      {article.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#212825]/75 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#212825] hover:text-[#C76B39] transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-[#C76B39]" />
                    Read Full Guide
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          <div className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-[#212825]/20 shadow-2xl">
            <div className="sticky top-0 z-10 bg-[#212825] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-[#D6BE9C]">
                <span>{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="p-1.5 text-white/75 hover:text-white cursor-pointer"
                aria-label="Close guide"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/9] max-h-72 w-full">
              <SafeImage
                src={activeArticle.image.src}
                alt={activeArticle.image.alt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <h2
                id="article-modal-title"
                className="font-[Montserrat] text-2xl sm:text-3xl font-bold text-[#212825]"
              >
                {activeArticle.title}
              </h2>

              <div className="bg-[#F7F5F0] border border-[#D6BE9C] p-5">
                <h3 className="text-xs font-bold text-[#212825] mb-3">
                  Key Planning Takeaways
                </h3>
                <ul className="space-y-2">
                  {activeArticle.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-[#212825]/85">
                      <CheckCircle2 className="w-4 h-4 text-[#C76B39] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#212825]/85 leading-relaxed">
                {activeArticle.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="pt-6 border-t border-[#212825]/10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#212825]/60 max-w-md">
                  Educational article only. Consult qualified engineers, surveyors, and local assemblies for site-specific advice.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveArticle(null);
                    navigate('/quote');
                  }}
                  className="px-5 py-2.5 text-xs font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors cursor-pointer"
                >
                  Request a Quotation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
