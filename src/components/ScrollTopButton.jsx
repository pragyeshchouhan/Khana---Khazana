import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      }}
      aria-label="Scroll back to top"
      className="fixed bottom-5 right-4 sm:right-6 z-30 w-12 h-12 rounded-full border-2 border-black dark:border-white bg-[#FFC107] text-black shadow-[4px_4px_0px_#000000] dark:shadow-[4px_4px_0px_#FFFFFF] hover:-translate-y-0.5 transition-transform flex items-center justify-center cursor-pointer"
    >
      <ArrowUp className="w-5 h-5" strokeWidth={2.6} />
    </button>
  );
}

