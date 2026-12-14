import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X, Sun, Check } from 'lucide-react';

export default function CookMode({ recipe, onClose }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [wakeActive, setWakeActive] = useState(false);

  const steps = recipe?.steps || [];
  const total = steps.length;
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === total - 1;

  useEffect(() => {
    let wakeLock = null;
    let cancelled = false;

    async function requestWakeLock() {
      if (!('wakeLock' in navigator)) return;
      try {
        wakeLock = await navigator.wakeLock.request('screen');
        if (!cancelled) setWakeActive(true);
        wakeLock.addEventListener('release', () => {
          if (!cancelled) setWakeActive(false);
        });
      } catch {
        if (!cancelled) setWakeActive(false);
      }
    }

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        requestWakeLock();
      }
    };

    requestWakeLock();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', handleVisibility);
      if (wakeLock) {
        wakeLock.release().catch(() => {});
      }
    };
  }, []);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && !isLast) setStepIndex((i) => i + 1);
      else if (e.key === 'ArrowLeft' && !isFirst) setStepIndex((i) => i - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, isFirst, isLast]);

  if (!recipe || total === 0) return null;

  const progress = Math.round(((stepIndex + 1) / total) * 100);

  return (
    <div
      className="fixed inset-0 z-50 bg-black text-white flex flex-col justify-between p-4 sm:p-8 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Cook mode for ${recipe.title}`}
    >
      {/* Top bar */}
      <div className="max-w-3xl w-full mx-auto space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#FFC107]">
              Cook Mode • Step {stepIndex + 1} of {total}
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-white truncate">
              {recipe.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold ${
                wakeActive
                  ? 'border-[#FFC107] text-[#FFC107]'
                  : 'border-white/25 text-white/60'
              }`}
            >
              <Sun className="w-3.5 h-3.5" strokeWidth={2.2} />
              {wakeActive ? 'Screen awake' : 'Wake lock unavailable'}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Exit cook mode"
              className="w-12 h-12 rounded-full border-2 border-white bg-black text-white hover:bg-[#FFC107] hover:text-black hover:border-[#FFC107] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
          <div
            className="h-full bg-[#FFC107] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Center: Large step text */}
      <div className="max-w-3xl w-full mx-auto my-8 flex-1 flex flex-col justify-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#FFC107] text-black font-extrabold text-2xl mb-6">
          {stepIndex + 1}
        </div>
        <p className="text-[clamp(26px,6vw,46px)] font-semibold leading-[1.2] tracking-tight text-white">
          {steps[stepIndex]}
        </p>
      </div>

      {/* Bottom controls — big one-hand tap targets */}
      <div className="max-w-3xl w-full mx-auto flex items-center gap-3 pt-4">
        <button
          type="button"
          onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
          disabled={isFirst}
          className="flex-1 min-h-[56px] px-5 rounded-full border-2 border-white bg-black text-white font-bold text-base sm:text-lg inline-flex items-center justify-center gap-2 disabled:opacity-30 hover:bg-white hover:text-black transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" strokeWidth={2.5} />
          <span>Back</span>
        </button>

        {isLast ? (
          <button
            type="button"
            onClick={onClose}
            className="flex-[1.4] min-h-[56px] px-6 rounded-full border-2 border-[#FFC107] bg-[#FFC107] text-black font-extrabold text-base sm:text-lg inline-flex items-center justify-center gap-2 hover:bg-white hover:border-white transition-colors cursor-pointer"
          >
            <Check className="w-5 h-5" strokeWidth={3} />
            <span>Finish Cooking</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setStepIndex((i) => Math.min(total - 1, i + 1))}
            className="flex-[1.4] min-h-[56px] px-6 rounded-full border-2 border-[#FFC107] bg-[#FFC107] text-black font-extrabold text-base sm:text-lg inline-flex items-center justify-center gap-2 hover:bg-white hover:border-white transition-colors cursor-pointer"
          >
            <span>Next Step</span>
            <ArrowRight className="w-5 h-5" strokeWidth={2.6} />
          </button>
        )}
      </div>
    </div>
  );
}

