import { ArrowUpRight, ChefHat } from 'lucide-react';
import { buildPageUrl } from '../utils/navigation';

export default function Footer({ onNavigate }) {
  const exploreLinks = [
    { label: 'Home', page: 'home', hash: '', href: buildPageUrl('home') },
    { label: 'All Dishes', page: 'list', hash: '', href: buildPageUrl('list') },
    { label: 'Add a Dish', page: 'add', hash: '', href: buildPageUrl('add') },
    { label: 'Shopping List', page: 'shopping', hash: '', href: buildPageUrl('shopping') },
    { label: 'About', page: 'home', hash: '#about', href: `${buildPageUrl('home')}#about` },
  ];

  const handleNav = (e, page, hash = '') => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(page, null, hash);
  };

  const connectLinks = [
    { label: 'GitHub', href: 'https://github.com/pragyeshchouhan', external: true },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/pragyesh-chouhan', external: true },
    { label: 'Email', href: 'mailto:pragyeshchouhan.dev@gmail.com', external: false },
  ];

  return (
    <footer className="relative bg-black text-white border-t-4 border-[#FFC107] mt-16 overflow-hidden">
      {/* Subtle top turmeric glow bar */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#FFC107]/20 via-[#FFC107] to-[#FFC107]/20"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFC107] text-black text-xs font-bold">
              <ChefHat className="w-3.5 h-3.5" strokeWidth={2.4} />
              <span>Ghar ka khana</span>
            </div>

            <p className="font-brand font-extrabold text-3xl sm:text-4xl tracking-tight text-[#FFC107]">
              Khana Khazana
            </p>

            <p className="font-editorial text-base sm:text-lg text-white/80 max-w-sm leading-relaxed">
              Family recipes, saved so they never get lost—straight from our kitchen counter to yours.
            </p>

            <div className="pt-1">
              <a
                href={buildPageUrl('add')}
                onClick={(e) => handleNav(e, 'add')}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#FFC107] text-black font-bold text-sm border-2 border-[#FFC107] hover:bg-white hover:border-white transition-colors"
              >
                <span>Add a Family Dish</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
              </a>
            </div>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FFC107] mb-3">
              Explore
            </p>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-1">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.page, link.hash)}
                    className="inline-flex items-center min-h-[44px] text-sm sm:text-base font-medium text-white/80 hover:text-[#FFC107] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect column */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FFC107] mb-3">
              Connect
            </p>
            <ul className="space-y-1">
              {connectLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-sm sm:text-base font-medium text-white/80 hover:text-[#FFC107] transition-colors"
                  >
                    <span>{link.label}</span>
                    {link.external && <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-white/60">
          <p>Made for ghar ka khana.</p>
          <p>Built by Pragyesh Chouhan · Indore</p>
        </div>
      </div>
    </footer>
  );
}
