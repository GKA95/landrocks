import React, { useRef, useState } from 'react';
import { ArrowLeftRight, CheckCircle2, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { SITE_IMAGES, TIMELINE_STAGES } from '../data/siteData';
import { SafeImage } from './SafeImage';

export function ConstructionTimeline() {
  const [selectedStageIndex, setSelectedStageIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const compareContainerRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const activeStage = TIMELINE_STAGES[selectedStageIndex];

  const updatePositionFromClientX = (clientX: number) => {
    const container = compareContainerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(5, Math.min(95, rawPct));
    setSliderPosition(Math.round(clamped));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="space-y-14">
      {/* Educational Attribution Banner */}
      <div className="flex items-start gap-3 bg-[#F7F5F0] border border-[#D6BE9C] px-4 py-3.5 text-xs sm:text-sm text-[#212825]">
        <Info className="w-4 h-4 text-[#C76B39] shrink-0 mt-0.5" />
        <p>
          <strong>Educational Construction Sequence:</strong> All photographs in this interactive timeline and before-and-after comparison are educational illustrations showing typical Ghanaian building stages, rather than verified LANDROCKS projects.
        </p>
      </div>

      {/* Stage Navigation Rail */}
      <div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {TIMELINE_STAGES.map((stage, idx) => {
            const isActive = idx === selectedStageIndex;
            return (
              <button
                key={stage.stageNumber}
                type="button"
                onClick={() => setSelectedStageIndex(idx)}
                className={`text-left p-3 border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#212825] text-white border-[#212825]'
                    : 'bg-white text-[#212825] border-[#212825]/15 hover:border-[#C76B39]'
                }`}
              >
                <span
                  className={`block text-xs font-bold tabular-nums ${
                    isActive ? 'text-[#D6BE9C]' : 'text-[#C76B39]'
                  }`}
                >
                  Stage 0{stage.stageNumber}
                </span>
                <span className="mt-1 block text-xs font-semibold leading-snug">
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Card */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#212825]/15 overflow-hidden">
          <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[360px]">
            <SafeImage
              src={activeStage.image.src}
              alt={activeStage.image.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4">
              <p className="text-xs text-white/90">
                {activeStage.image.caption}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#C76B39]">
                <span className="tabular-nums">
                  Stage 0{activeStage.stageNumber} of 0{TIMELINE_STAGES.length}
                </span>
                <span>Typical Sequence</span>
              </div>
              <h3 className="mt-2 font-[Montserrat] text-xl sm:text-2xl font-bold text-[#212825]">
                {activeStage.title}
              </h3>
              <p className="mt-3 text-sm text-[#212825]/80 leading-relaxed">
                {activeStage.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {activeStage.activities.map((activity) => (
                  <li key={activity} className="flex items-start gap-2.5 text-sm text-[#212825]">
                    <CheckCircle2 className="w-4 h-4 text-[#C76B39] shrink-0 mt-0.5" />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-[#212825]/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSelectedStageIndex((i) => Math.max(0, i - 1))}
                disabled={selectedStageIndex === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[#212825]/20 text-[#212825] disabled:opacity-40 hover:bg-[#F7F5F0] transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous Stage
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedStageIndex((i) => Math.min(TIMELINE_STAGES.length - 1, i + 1))
                }
                disabled={selectedStageIndex === TIMELINE_STAGES.length - 1}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#212825] text-white disabled:opacity-40 hover:bg-[#C76B39] transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                Next Stage
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Before-and-After Comparison Slider */}
      <div className="bg-[#212825] text-white p-6 sm:p-10 blueprint-grid">
        <div className="max-w-3xl mb-6">
          <p className="text-xs font-semibold text-[#D6BE9C] tracking-wider">
            Illustrative Transformation Comparison
          </p>
          <h3 className="mt-2 font-[Montserrat] text-2xl sm:text-3xl font-bold text-white">
            From Undeveloped Plot to Completed Ghanaian Residence
          </h3>
          <p className="mt-2 text-sm text-white/80 leading-relaxed">
            Drag the comparison handle below to compare an undeveloped surveyed laterite plot in Oyarifa hills with an illustrative completed contemporary residential property.
          </p>
        </div>

        <div
          ref={compareContainerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="relative w-full aspect-[16/9] max-h-[500px] overflow-hidden border border-white/20 select-none touch-none cursor-ew-resize"
        >
          {/* After Image (Full Background) */}
          <img
            src={SITE_IMAGES.residentialVilla.src}
            alt={SITE_IMAGES.residentialVilla.alt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Before Image (Clipped Left Side) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <img
              src={SITE_IMAGES.undevelopedPlot.src}
              alt={SITE_IMAGES.undevelopedPlot.alt}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Labels */}
          <div className="absolute top-4 left-4 bg-[#212825]/85 border border-white/20 px-3 py-1.5 text-xs font-semibold text-[#D6BE9C] pointer-events-none">
            Before: Undeveloped Plot (Illustration)
          </div>
          <div className="absolute top-4 right-4 bg-[#212825]/85 border border-white/20 px-3 py-1.5 text-xs font-semibold text-white pointer-events-none">
            After: Completed Property (Illustration)
          </div>

          {/* Vertical Divider Line & Handle */}
          <div
            className="absolute inset-y-0 w-0.5 bg-[#C76B39] pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#C76B39] text-white flex items-center justify-center shadow-lg border-2 border-white">
              <ArrowLeftRight className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Accessible Range Control */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <label className="flex items-center gap-3 text-xs text-white/80 flex-1 max-w-md">
            <span className="whitespace-nowrap">Comparison Split:</span>
            <input
              type="range"
              min={5}
              max={95}
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              aria-label="Before and after comparison slider"
              className="w-full accent-[#C76B39] cursor-pointer"
            />
            <span className="tabular-nums font-semibold text-[#D6BE9C] w-10">
              {sliderPosition}%
            </span>
          </label>
          <p className="text-xs text-white/65">
            Educational visual illustration only; not an actual LANDROCKS before-and-after project.
          </p>
        </div>
      </div>
    </div>
  );
}
