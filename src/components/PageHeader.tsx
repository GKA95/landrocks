import { ArrowRight } from 'lucide-react';
import { AppRoute } from '../config/routes';
import { useRouter } from '../context/RouterContext';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  currentPageLabel: string;
  ctaLabel?: string;
  ctaRoute?: AppRoute;
}

export function PageHeader({
  kicker,
  title,
  description,
  currentPageLabel,
  ctaLabel,
  ctaRoute = '/quote',
}: PageHeaderProps) {
  const { navigate } = useRouter();

  return (
    <section className="relative bg-[#212825] text-white border-b border-white/10 overflow-hidden blueprint-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <nav className="flex items-center gap-2 text-xs text-white/65 mb-6" aria-label="Breadcrumb">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="hover:text-white transition-colors"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#D6BE9C] font-medium">{currentPageLabel}</span>
        </nav>

        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#D6BE9C] tracking-wider">
            {kicker}
          </p>
          <h1 className="mt-2 font-[Montserrat] text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
            {title}
          </h1>
          <div className="w-16 h-0.5 bg-[#C76B39] mt-5 mb-5" />
          <p className="text-base sm:text-lg text-white/82 leading-relaxed">
            {description}
          </p>

          {ctaLabel && (
            <div className="mt-7">
              <button
                type="button"
                onClick={() => navigate(ctaRoute)}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors cursor-pointer whitespace-nowrap"
              >
                {ctaLabel}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
