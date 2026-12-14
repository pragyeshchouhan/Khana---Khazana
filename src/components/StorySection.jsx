import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeartHandshake, BookOpenText, Flame } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function StorySection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.story-card',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.story-grid',
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="story" ref={sectionRef} className="scroll-mt-20 relative bg-transparent pt-10">
      {/* Curved top edge */}
      <div className="w-full overflow-hidden leading-none">
        <svg
          className="w-full h-12 sm:h-20 block"
          viewBox="0 0 1440 87"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 87 C 360 -29 1080 -29 1440 87 Z"
            fill="#000000"
          />
          <path
            d="M0 87 C 360 -29 1080 -29 1440 87"
            fill="none"
            strokeWidth="3"
            className="stroke-transparent dark:stroke-[#FFC107]"
          />
        </svg>
      </div>

      <div className="bg-black text-white pb-16 sm:pb-24 pt-6 sm:pt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12 sm:mb-16">
            <h2 className="text-[clamp(34px,6vw,68px)] font-light leading-[0.98] tracking-[-0.02em] uppercase">
              Not another food blog.{' '}
              <span className="text-[#FFC107] font-normal">Your family&apos;s kitchen.</span>
            </h2>
            <p className="mt-4 text-base sm:text-xl text-white/75">
              (Real spoons, real hands, zero ads before the recipe.)
            </p>
          </div>

          {/* Varied asymmetric layout (not 3 identical cards in a row) */}
          <div className="story-grid grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
            <div className="story-card md:col-span-7 rounded-3xl bg-white dark:bg-black text-black dark:text-white p-6 sm:p-8 border-2 border-white flex flex-col justify-between">
              <div className="w-12 h-12 rounded-2xl bg-[#FFC107] border-2 border-black flex items-center justify-center mb-6">
                <HeartHandshake className="w-6 h-6 text-black" strokeWidth={2.2} />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Every dish has a name on it
                </h3>
                <p className="mt-3 text-base sm:text-lg text-black/80 dark:text-white/80 leading-relaxed">
                  Whether it&apos;s Nani&apos;s Aloo Paratha or Papa&apos;s Sunday Rajma, you always know who taught it and why it matters.
                </p>
              </div>
            </div>

            <div className="story-card md:col-span-5 rounded-3xl bg-[#FFC107] text-black p-6 sm:p-8 border-2 border-[#FFC107] flex flex-col justify-between">
              <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center mb-6">
                <BookOpenText className="w-6 h-6" strokeWidth={2.2} />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Straight to the stove
                </h3>
                <p className="mt-3 text-base sm:text-lg text-black/85 leading-relaxed">
                  Clear ingredients, numbered steps, and a shopping list that keeps everything in one place.
                </p>
              </div>
            </div>

            <div className="story-card md:col-span-12 rounded-3xl bg-black text-white p-6 sm:p-8 border-2 border-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-white text-black flex items-center justify-center">
                  <Flame className="w-6 h-6" strokeWidth={2.2} />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold">
                    Built for one hand at the counter
                  </h3>
                  <p className="text-sm sm:text-base text-white/75 mt-1">
                    Big photos, large tap targets, and nothing extra getting in your way while cooking.
                  </p>
                </div>
              </div>
              <a
                href="#featured"
                className="btn-pill-shadow shrink-0 text-sm sm:text-base"
              >
                Jump to Recipes
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
