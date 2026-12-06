import { useEffect, useState } from 'react';
import { ArrowRight, CheckSquare, Info, RotateCcw, Square } from 'lucide-react';
import { READINESS_CHECKLIST_ITEMS } from '../data/siteData';
import { useRouter } from '../context/RouterContext';

const STORAGE_KEY = 'landrocks_project_readiness_v1';

export function ProjectReadinessChecklist({ compact = false }: { compact?: boolean }) {
  const { navigate, setAttachedChecklistSummary } = useRouter();
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((id): id is string => typeof id === 'string');
        }
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage errors
    }
  }, [checkedIds]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetChecklist = () => {
    setCheckedIds([]);
  };

  const completedCount = checkedIds.length;
  const totalCount = READINESS_CHECKLIST_ITEMS.length;
  const percentage = Math.round((completedCount / totalCount) * 100);

  const completedItems = READINESS_CHECKLIST_ITEMS.filter((item) =>
    checkedIds.includes(item.id)
  );
  const outstandingItems = READINESS_CHECKLIST_ITEMS.filter(
    (item) => !checkedIds.includes(item.id)
  );

  const handleIncludeInEnquiry = () => {
    const summaryLines = [
      `Project Readiness Checklist (${completedCount}/${totalCount} completed):`,
      completedItems.length > 0
        ? `Ready: ${completedItems.map((i) => i.label).join('; ')}`
        : 'Ready: None marked yet',
      outstandingItems.length > 0
        ? `Outstanding: ${outstandingItems.map((i) => i.label).join('; ')}`
        : 'Outstanding: All preparation items checked',
    ].join('\n');

    setAttachedChecklistSummary(summaryLines);
    navigate('/quote');
  };

  return (
    <div className="bg-white border border-[#212825]/15 p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#212825]/12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#C76B39] tracking-wider">
            Interactive Preparation Tool
          </p>
          <h2 className="mt-1.5 font-[Montserrat] text-2xl sm:text-3xl font-bold text-[#212825]">
            Project Readiness Assessment
          </h2>
          <p className="mt-2 text-sm text-[#212825]/75 leading-relaxed">
            Tick the preparation steps you have already completed. Your checklist progress stays locally in your browser and can be attached to a project quotation enquiry.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="text-right">
            <span className="block text-2xl font-extrabold font-[Montserrat] text-[#212825] tabular-nums">
              {completedCount} / {totalCount}
            </span>
            <span className="text-xs text-[#212825]/65 tabular-nums">
              {percentage}% prepared
            </span>
          </div>
          <button
            type="button"
            onClick={resetChecklist}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#212825]/20 text-[#212825]/80 hover:bg-[#F7F5F0] transition-colors cursor-pointer"
            title="Reset checklist"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-[#F7F5F0] mt-6 overflow-hidden">
        <div
          className="h-full bg-[#C76B39] transition-all duration-300"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Project readiness completion"
        />
      </div>

      {/* Checklist Items */}
      <div className={`mt-6 grid grid-cols-1 ${compact ? 'md:grid-cols-2' : 'md:grid-cols-2'} gap-3.5`}>
        {READINESS_CHECKLIST_ITEMS.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-pressed={isChecked}
              className={`text-left p-4 border transition-colors flex items-start gap-3 cursor-pointer ${
                isChecked
                  ? 'bg-[#F7F5F0] border-[#C76B39]'
                  : 'bg-white border-[#212825]/15 hover:border-[#212825]/40'
              }`}
            >
              {isChecked ? (
                <CheckSquare className="w-5 h-5 text-[#C76B39] shrink-0 mt-0.5" />
              ) : (
                <Square className="w-5 h-5 text-[#212825]/40 shrink-0 mt-0.5" />
              )}
              <div>
                <span className="block text-sm font-semibold text-[#212825]">
                  {item.label}
                </span>
                <span className="mt-1 block text-xs text-[#212825]/70 leading-relaxed">
                  {item.guidance}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Outstanding Preparation Summary & Action */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-6 border-t border-[#212825]/12">
        <div className="lg:col-span-7 bg-[#F7F5F0] p-5 border border-[#212825]/10">
          <h3 className="text-sm font-bold text-[#212825]">
            {outstandingItems.length === 0
              ? 'All Listed Preparation Items Checked'
              : `Outstanding Preparation Items (${outstandingItems.length})`}
          </h3>
          {outstandingItems.length === 0 ? (
            <p className="mt-2 text-xs text-[#212825]/80 leading-relaxed">
              You have indicated readiness across all eight preparation checkpoints. You can include this readiness summary directly in your quotation enquiry.
            </p>
          ) : (
            <ul className="mt-2.5 space-y-1.5 text-xs text-[#212825]/80">
              {outstandingItems.map((item) => (
                <li key={item.id} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#C76B39] shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <button
            type="button"
            onClick={handleIncludeInEnquiry}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#212825] text-white hover:bg-[#C76B39] transition-colors cursor-pointer"
          >
            Include Checklist Summary in Enquiry
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex items-start gap-2.5 text-xs text-[#212825]/70 leading-relaxed">
            <Info className="w-4 h-4 text-[#C76B39] shrink-0 mt-0.5" />
            <p>
              Educational Notice: This checklist helps structure project preparation and does not replace qualified civil/structural engineering, surveying, legal, or permitting advice. Only non-sensitive checklist selections are stored locally in your browser.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
