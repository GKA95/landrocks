import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';

export function FaqPage() {
  const { navigate } = useRouter();
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(FAQ_ITEMS.map((f) => f.category)))];
  const visibleFaqs =
    categoryFilter === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((f) => f.category === categoryFilter);

  return (
    <div>
      <PageHeader
        kicker="Answers & Guidance"
        title="Frequently Asked Questions"
        description="Clear answers on submitting project enquiries, pre-construction preparation, diaspora communication, and demonstration portfolio transparency."
        currentPageLabel="Frequently Asked Questions"
        ctaLabel="Request a Quotation"
      />

      <section className="bg-[#F7F5F0] py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[#212825] text-white border-[#212825]'
                    : 'bg-white text-[#212825]/80 border-[#212825]/15 hover:border-[#C76B39]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {visibleFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white border border-[#212825]/15 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F7F5F0]/50 transition-colors"
                  >
                    <div>
                      <span className="block text-xs font-semibold text-[#C76B39]">
                        {item.category}
                      </span>
                      <span className="mt-1 block font-[Montserrat] text-base font-bold text-[#212825]">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#212825]/70 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C76B39]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm text-[#212825]/80 leading-relaxed border-t border-[#212825]/10">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-12 bg-[#212825] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-[Montserrat] text-xl font-bold">
                Still Have a Question About Your Project?
              </h2>
              <p className="mt-1.5 text-sm text-white/80">
                Reach out through our Contact Us page or start a structured quotation enquiry.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors cursor-pointer whitespace-nowrap"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
