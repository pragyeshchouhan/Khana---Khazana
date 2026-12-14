import { useEffect, useState } from 'react';
import {
  X,
  Home,
  UtensilsCrossed,
  PlusCircle,
  ShoppingBag,
  Info,
  Sun,
  Moon,
} from 'lucide-react';
import { buildPageUrl } from '../utils/navigation';

export default function SideNav({
  open,
  onClose,
  view,
  shoppingCount,
  darkMode,
  onToggleDarkMode,
  onNavigate,
}) {
  const [rendered, setRendered] = useState(open);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) {
      setRendered(true);
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
      return () => cancelAnimationFrame(id);
    } else {
      setVisible(false);
      const timer = setTimeout(() => setRendered(false), 280);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!rendered) return null;

  const navItems = [
    {
      label: 'Home',
      page: 'home',
      hash: '',
      href: buildPageUrl('home'),
      active: view === 'home',
      icon: Home,
    },
    {
      label: 'All Dishes',
      page: 'list',
      hash: '',
      href: buildPageUrl('list'),
      active: view === 'list',
      icon: UtensilsCrossed,
    },
    {
      label: 'Add a Family Dish',
      page: 'add',
      hash: '',
      href: buildPageUrl('add'),
      active: view === 'add',
      icon: PlusCircle,
    },
    {
      label: 'Shopping List',
      page: 'shopping',
      hash: '',
      href: buildPageUrl('shopping'),
      active: view === 'shopping',
      icon: ShoppingBag,
      badge: shoppingCount > 0 ? shoppingCount : null,
    },
    {
      label: 'About',
      page: 'home',
      hash: '#about',
      href: `${buildPageUrl('home')}#about`,
      active: false,
      icon: Info,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-out drawer */}
      <aside
        className={`relative z-10 w-[86vw] max-w-xs bg-white dark:bg-black border-l-2 border-black dark:border-white h-[100dvh] flex flex-col justify-between p-5 sm:p-6 shadow-[-8px_0px_0px_#000000] dark:shadow-[-8px_0px_0px_#FFC107] overflow-y-auto transition-all duration-300 ease-out ${
          visible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-90'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-3 pb-5 border-b-2 border-black/15 dark:border-white/20">
            <span className="font-brand font-extrabold text-2xl text-black dark:text-white">
              Menu
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="w-11 h-11 rounded-full border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white hover:bg-[#FFC107] hover:text-black hover:rotate-90 flex items-center justify-center transition-all duration-200 cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>

          <nav
            className="mt-5 space-y-2.5 [perspective:1000px] [transform-style:preserve-3d]"
            aria-label="Menu options"
          >
            {navItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.label}-${visible ? 'in' : 'out'}`}
                  style={{
                    animationDelay: visible ? `${idx * 55 + 60}ms` : '0ms',
                  }}
                  className={visible ? 'nav-item-3d' : 'opacity-0 translate-x-6 transition-all duration-200'}
                >
                  <a
                    href={item.href}
                    onClick={(e) => {
                      if (onNavigate && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                        e.preventDefault();
                        onNavigate(item.page, null, item.hash);
                      }
                      onClose();
                    }}
                    onMouseMove={(e) => {
                      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
                      const rect = e.currentTarget.getBoundingClientRect();
                      const nx = (e.clientX - rect.left) / rect.width - 0.5;
                      const ny = (e.clientY - rect.top) / rect.height - 0.5;
                      e.currentTarget.style.transform = `perspective(700px) rotateX(${(-ny * 10).toFixed(2)}deg) rotateY(${(nx * 12).toFixed(2)}deg) translateZ(10px)`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = '';
                    }}
                    className={`flex items-center justify-between gap-3 min-h-[48px] px-4 rounded-2xl border-2 border-black dark:border-white font-semibold text-base transition-[background-color,color,box-shadow,transform] duration-200 will-change-transform ${
                      item.active
                        ? 'bg-[#FFC107] text-black shadow-[4px_4px_0px_#000000] dark:shadow-[4px_4px_0px_#FFFFFF]'
                        : 'bg-white dark:bg-black text-black dark:text-white hover:bg-[#FFC107] hover:text-black hover:shadow-[4px_4px_0px_#000000] dark:hover:shadow-[4px_4px_0px_#FFC107]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-5 h-5 shrink-0" strokeWidth={2.3} />
                      <span>{item.label}</span>
                    </span>
                    {item.badge != null && (
                      <span className="px-2 py-0.5 text-xs font-extrabold rounded-full bg-black text-[#FFC107] border border-black">
                        {item.badge}
                      </span>
                    )}
                  </a>
                </div>
              );
            })}
          </nav>
        </div>

        <div
          style={{
            animationDelay: visible ? `${navItems.length * 55 + 80}ms` : '0ms',
          }}
          className={`pt-5 border-t-2 border-black/15 dark:border-white/20 ${
            visible ? 'nav-item-3d' : 'opacity-0 translate-x-6 transition-all duration-200'
          }`}
        >
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="w-full min-h-[48px] px-4 rounded-2xl border-2 border-black dark:border-white bg-black dark:bg-white text-white dark:text-black font-semibold text-base flex items-center justify-between gap-3 hover:bg-[#FFC107] hover:text-black transition-colors duration-300 cursor-pointer"
          >
            <span className="flex items-center gap-3">
              <span key={darkMode ? 'sun' : 'moon'} className="theme-icon-animate inline-flex">
                {darkMode ? (
                  <Sun className="w-5 h-5" strokeWidth={2.3} />
                ) : (
                  <Moon className="w-5 h-5" strokeWidth={2.3} />
                )}
              </span>
              <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FFC107] text-black transition-transform duration-200">
              Switch
            </span>
          </button>
        </div>
      </aside>
    </div>
  );
}
