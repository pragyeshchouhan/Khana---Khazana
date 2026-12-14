import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import DishImage from './DishImage';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-left"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7 space-y-7">
          <h2 className="text-[clamp(38px,6.5vw,68px)] font-extrabold tracking-[-0.03em] leading-[0.98] text-black dark:text-white">
            Recipes{' '}
            <span className="bg-[#FFC107] text-black px-2.5 py-0.5 rounded-lg inline-block">
              worth
            </span>{' '}
            keeping.
          </h2>

          <div className="font-editorial space-y-5 max-w-xl">
            <p className="text-xl sm:text-2xl font-medium text-black dark:text-white leading-snug tracking-[-0.01em]">
              Every family has a few dishes that everyone asks for. Nani&apos;s dal. Papa&apos;s Sunday paratha. The sweet that only shows up at Diwali.
            </p>
            <p className="text-lg sm:text-xl text-black/85 dark:text-white/85 leading-relaxed">
              Most of these recipes are not written down. They live in someone&apos;s head, or on an old torn page, or in a WhatsApp message nobody can find.
            </p>
            <p className="text-lg sm:text-xl text-black/85 dark:text-white/85 leading-relaxed">
              I made Khana Khazana to keep them in one place. Each recipe has the name of the person who cooks it and a few lines about why it matters. You can follow the steps on your phone while you cook, and add the ingredients to a shopping list.
            </p>
            <p className="text-lg sm:text-xl italic font-medium text-black/95 dark:text-white/95 leading-relaxed">
              It is a small project. It does a few things, and I tried to make them work properly.
            </p>
          </div>

          <div className="font-editorial pt-5 border-t border-black/15 dark:border-white/20 space-y-1.5 text-lg sm:text-xl text-black dark:text-white leading-relaxed max-w-xl">
            <p className="font-semibold">I&apos;m Pragyesh Chouhan, a BTech student in Indore.</p>
            <p className="text-black/85 dark:text-white/85">
              I picked this idea because every family has recipes that nobody ever wrote down.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-2 pt-1">
            <a
              href="https://github.com/pragyeshchouhan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] py-2 text-base sm:text-lg font-semibold text-black dark:text-white underline decoration-2 underline-offset-4 hover:text-[#FFC107] transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/pragyesh-chouhan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] py-2 text-base sm:text-lg font-semibold text-black dark:text-white underline decoration-2 underline-offset-4 hover:text-[#FFC107] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:pragyeshchouhan.dev@gmail.com"
              className="inline-flex items-center min-h-[44px] py-2 text-base sm:text-lg font-semibold text-black dark:text-white underline decoration-2 underline-offset-4 hover:text-[#FFC107] transition-colors"
            >
              Email
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="w-full aspect-[4/5] overflow-hidden rounded-3xl border-2 border-black dark:border-white bg-black shadow-[8px_8px_0px_#000000] dark:shadow-[8px_8px_0px_#FFC107]">
            <DishImage
              src="/images/chappan-bhog-thali.jpg"
              alt="Traditional Indian 56 Bhog Thali"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
