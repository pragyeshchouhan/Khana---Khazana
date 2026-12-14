import { useState } from 'react';
import { ShoppingBag, Sun, Moon, Menu, X } from 'lucide-react';
import { buildPageUrl } from '../utils/navigation';
import SideNav from './SideNav';

export default function Header({
  view,
  shoppingCount,
  darkMode,
  onToggleDarkMode,
  onNavigate,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (e, page, hash = '') => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(page, null, hash);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-black/95 backdrop-blur-sm border-b-2 border-black dark:border-white transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2">
        <a
          href={buildPageUrl('home')}
          onClick={(e) => handleNavClick(e, 'home')}
          className="font-brand font-extrabold text-lg sm:text-2xl md:text-3xl tracking-tight text-black dark:text-white hover:opacity-80 transition-opacity min-h-[44px] flex items-center shrink-0"
        >
          Khana Khazana
        </a>

        <nav className="flex items-center gap-1.5 sm:gap-2.5">
          <a
            href={buildPageUrl('home')}
            onClick={(e) => handleNavClick(e, 'home')}
            className={`hidden sm:inline-flex items-center min-h-[44px] px-4 rounded-full border-2 border-black dark:border-white font-medium text-sm sm:text-base transition-colors ${
              view === 'home'
                ? 'bg-[#FFC107] text-black font-semibold'
                : 'bg-white dark:bg-black text-black dark:text-white hover:bg-[#FFC107] hover:text-black'
            }`}
          >
            Home
          </a>
          <a
            href={buildPageUrl('list')}
            onClick={(e) => handleNavClick(e, 'list')}
            className={`hidden sm:inline-flex items-center min-h-[44px] px-3 sm:px-4 rounded-full border-2 border-black dark:border-white font-semibold text-sm sm:text-base transition-colors ${
              view === 'list'
                ? 'bg-[#FFC107] text-black'
                : 'bg-white dark:bg-black text-black dark:text-white hover:bg-[#FFC107] hover:text-black'
            }`}
          >
            Dishes
          </a>
          <a
            href={`${buildPageUrl('home')}#about`}
            onClick={(e) => handleNavClick(e, 'home', '#about')}
            className="hidden sm:inline-flex items-center min-h-[44px] px-4 rounded-full border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white font-medium text-sm sm:text-base hover:bg-[#FFC107] hover:text-black transition-colors"
          >
            About
          </a>

          <a
            href={buildPageUrl('shopping')}
            onClick={(e) => handleNavClick(e, 'shopping')}
            aria-label={`Shopping list (${shoppingCount} items)`}
            className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 sm:px-4 rounded-full border-2 border-black dark:border-white font-semibold text-sm sm:text-base transition-colors ${
              view === 'shopping'
                ? 'bg-[#FFC107] text-black'
                : 'bg-black dark:bg-white text-white dark:text-black hover:bg-[#FFC107] hover:text-black'
            }`}
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={2.3} />
            <span>List</span>
            {shoppingCount > 0 && (
              <span className="px-1.5 py-0.5 text-xs font-extrabold rounded-full bg-[#FFC107] text-black border border-black leading-none">
                {shoppingCount}
              </span>
            )}
          </a>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-11 h-11 rounded-full border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-[#FFC107] flex items-center justify-center hover:bg-[#FFC107] hover:text-black hover:scale-105 active:scale-95 transition-all duration-300 shrink-0 cursor-pointer"
          >
            <span key={darkMode ? 'sun' : 'moon'} className="theme-icon-animate inline-flex">
              {darkMode ? (
                <Sun className="w-5 h-5" strokeWidth={2.3} />
              ) : (
                <Moon className="w-5 h-5" strokeWidth={2.3} />
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className={`w-11 h-11 rounded-full border-2 border-black dark:border-white bg-[#FFC107] text-black flex items-center justify-center hover:bg-black hover:text-[#FFC107] dark:hover:bg-white dark:hover:text-black hover:scale-105 active:scale-95 transition-all duration-200 shrink-0 cursor-pointer ${
              menuOpen ? 'rotate-90' : 'rotate-0'
            }`}
          >
            {menuOpen ? (
              <X className="w-5 h-5" strokeWidth={2.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={2.4} />
            )}
          </button>
        </nav>
      </div>
    </header>

    <SideNav
      open={menuOpen}
      onClose={() => setMenuOpen(false)}
      view={view}
      shoppingCount={shoppingCount}
      darkMode={darkMode}
      onToggleDarkMode={onToggleDarkMode}
      onNavigate={onNavigate}
    />
  </>
  );
}
