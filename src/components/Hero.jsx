import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, Clock, ChefHat } from 'lucide-react';
import DishImage from './DishImage';

const HERO_LINES = ['FAMILY', 'DISHES.', 'KEPT ALIVE.'];

export default function Hero({ recipes, onSelectRecipe, onViewAll }) {
  const featured = recipes.filter((r) => r.featured);
  const slides = featured.length > 0 ? featured : recipes.slice(0, 4);

  const [index, setIndex] = useState(0);
  const heroRef = useRef(null);
  const cardRef = useRef(null);
  const touchStartX = useRef(null);

  const current = slides[index % slides.length];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const letters = heroRef.current.querySelectorAll('.hero-letter');
      const targetColor = document.documentElement.classList.contains('dark')
        ? '#FFFFFF'
        : '#000000';
      gsap.fromTo(
        letters,
        { scale: 0.78, opacity: 0, color: '#FFC107' },
        {
          scale: 1,
          opacity: 1,
          color: targetColor,
          duration: 0.55,
          stagger: 0.035,
          ease: 'elastic.out(1.2, 0.55)',
          clearProps: 'color,transform',
        }
      );

      gsap.fromTo(
        '.hero-stage',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, delay: 0.25, ease: 'power3.out' }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const goToSlide = (targetIdx, dirOverride = null) => {
    if (slides.length <= 1 || targetIdx === index) return;
    const dir = dirOverride ?? (targetIdx > index ? 1 : -1);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !cardRef.current) {
      setIndex(targetIdx);
      return;
    }

    gsap.killTweensOf(cardRef.current);
    gsap.to(cardRef.current, {
      x: -24 * dir,
      rotate: -2 * dir,
      opacity: 0,
      duration: 0.18,
      ease: 'power2.in',
      onComplete: () => {
        setIndex(targetIdx);
        if (!cardRef.current) return;
        gsap.fromTo(
          cardRef.current,
          { x: 32 * dir, rotate: 2.5 * dir, opacity: 0 },
          { x: 0, rotate: 0, opacity: 1, duration: 0.45, ease: 'elastic.out(0.9, 0.65)' }
        );
      },
    });
  };

  const switchSlide = (dir) => {
    const nextIdx = (index + dir + slides.length) % slides.length;
    goToSlide(nextIdx, dir);
  };

  if (!current) return null;

  return (
    <section ref={heroRef} className="bg-transparent pt-6 pb-16 sm:pt-10 sm:pb-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left: Big typed display headline */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFC107] border-2 border-black text-black text-xs sm:text-sm font-semibold">
              <ChefHat className="w-4 h-4" strokeWidth={2.2} />
              <span>Ghar ka khana, written down</span>
            </div>

            <h1 className="text-[clamp(34px,9.5vw,96px)] font-light leading-[0.92] tracking-[-0.035em] text-black dark:text-white uppercase">
              {HERO_LINES.map((line, lineIdx) => (
                <span key={lineIdx} className="block whitespace-nowrap">
                  {line.split('').map((ch, charIdx) => (
                    <span key={charIdx} className="hero-letter inline-block">
                      {ch === ' ' ? '\u00A0' : ch}
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <p className="text-base sm:text-lg text-black/80 dark:text-white/80 max-w-md leading-relaxed">
              Every dish here belongs to someone in the family—with their real measures, simple steps, and the story behind it.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onSelectRecipe(current.id)}
                className="btn-pill-shadow text-base sm:text-lg cursor-pointer"
              >
                Cook {current.madeBy}&apos;s Dish
              </button>
              <button
                type="button"
                onClick={onViewAll}
                className="inline-flex items-center min-h-[48px] px-5 rounded-full border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white font-semibold text-base hover:bg-black hover:text-white dark:hover:bg-[#FFC107] dark:hover:text-black transition-colors cursor-pointer"
              >
                Browse All {recipes.length}
              </button>
            </div>
          </div>

          {/* Right: Interactive featured dish showcase (wheel-inspired switcher) */}
          <div
            className="lg:col-span-6 hero-stage"
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                switchSlide(-1);
              } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                switchSlide(1);
              }
            }}
          >
            <div className="relative" aria-roledescription="carousel" aria-label="Featured family dishes">
              <div className="sr-only" aria-live="polite">
                Showing {current.title} made by {current.madeBy}, {index + 1} of {slides.length}
              </div>
              <div
                ref={cardRef}
                onClick={() => onSelectRecipe(current.id)}
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (touchStartX.current === null) return;
                  const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
                  touchStartX.current = null;
                  if (Math.abs(delta) > 45) {
                    switchSlide(delta < 0 ? 1 : -1);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectRecipe(current.id);
                  }
                }}
                className="group cursor-pointer rounded-3xl border-2 border-black dark:border-white bg-white dark:bg-black overflow-hidden shadow-[6px_6px_0px_#000000] dark:shadow-[6px_6px_0px_#FFC107] hover:shadow-[9px_9px_0px_#000000] dark:hover:shadow-[9px_9px_0px_#FFC107] transition-shadow"
              >
                <div className="relative aspect-[4/3] w-full bg-black overflow-hidden border-b-2 border-black dark:border-white">
                  <DishImage
                    src={current.image}
                    alt={current.title}
                    priority
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#FFC107] border-2 border-black text-black text-xs sm:text-sm font-bold">
                      Made by {current.madeBy}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white border-2 border-black text-black text-xs sm:text-sm font-semibold inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" strokeWidth={2.3} />
                      {current.totalTime} min
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-black dark:text-white leading-tight">
                      {current.title}
                    </h2>
                    <span className="shrink-0 text-xs font-bold px-2.5 py-1 rounded-full border border-black dark:border-white text-black dark:text-white">
                      {index + 1}/{slides.length}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm sm:text-base text-black/80 dark:text-white/80 leading-snug line-clamp-2">
                    &ldquo;{current.story}&rdquo;
                  </p>
                </div>
              </div>

              {/* MotionSites-style circular controls + pagination dots */}
              <div className="flex items-center justify-between gap-3 mt-4">
                <div className="flex items-center gap-2" role="tablist" aria-label="Choose featured dish">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === index}
                      aria-label={`Show ${slide.title}`}
                      onClick={() => goToSlide(idx)}
                      className={`h-3 rounded-full border-2 border-black dark:border-white transition-all cursor-pointer ${
                        idx === index
                          ? 'w-7 bg-[#FFC107]'
                          : 'w-3 bg-white dark:bg-black hover:bg-[#FFC107]/60'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Previous featured dish"
                    onClick={() => switchSlide(-1)}
                    className="btn-circle cursor-pointer"
                  >
                    <ArrowLeft className="w-5 h-5" strokeWidth={2.4} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next featured dish"
                    onClick={() => switchSlide(1)}
                    className="btn-circle cursor-pointer"
                  >
                    <ArrowRight className="w-5 h-5" strokeWidth={2.4} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

