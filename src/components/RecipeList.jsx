import { useMemo, useState } from 'react';
import { Search, X, UtensilsCrossed, Heart, Plus, SlidersHorizontal } from 'lucide-react';
import RecipeCard from './RecipeCard';
import CustomSelect from './CustomSelect';

const CATEGORIES = ['All', 'Breakfast', 'Main', 'Snacks', 'Dessert'];

export default function RecipeList({
  recipes,
  favorites = [],
  onToggleFavorite,
  onSelectRecipe,
  onOpenAddRecipe,
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [maker, setMaker] = useState('All');
  const [maxTime, setMaxTime] = useState('all'); // 'all' | '25' | '40'
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'fastest' | 'az'
  const [showFilters, setShowFilters] = useState(false);

  const makers = useMemo(() => {
    const unique = Array.from(new Set(recipes.map((r) => r.madeBy).filter(Boolean)));
    return ['All', ...unique];
  }, [recipes]);

  const activeExtraCount =
    (maker !== 'All' ? 1 : 0) +
    (maxTime !== 'all' ? 1 : 0) +
    (sortBy !== 'default' ? 1 : 0);

  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = recipes.filter((r) => {
      if (onlyFavorites && !favoriteSet.has(r.id)) return false;
      if (category !== 'All' && r.category !== category) return false;
      if (maker !== 'All' && r.madeBy !== maker) return false;
      if (maxTime === '25' && r.totalTime > 25) return false;
      if (maxTime === '40' && r.totalTime > 40) return false;
      if (!q) return true;
      const inTitle = r.title.toLowerCase().includes(q);
      const inMaker = r.madeBy.toLowerCase().includes(q);
      const inStory = r.story.toLowerCase().includes(q);
      const inIngredients = r.ingredients.some((ing) =>
        ing.name.toLowerCase().includes(q)
      );
      return inTitle || inMaker || inStory || inIngredients;
    });

    if (sortBy === 'fastest') {
      return [...list].sort((a, b) => a.totalTime - b.totalTime);
    }
    if (sortBy === 'az') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [recipes, favoriteSet, onlyFavorites, query, category, maker, maxTime, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setOnlyFavorites(false);
    setMaker('All');
    setMaxTime('all');
    setSortBy('default');
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-[clamp(36px,8vw,64px)] font-bold tracking-tight leading-[0.98] text-black dark:text-white">
            All Family Dishes
          </h1>
          <p className="mt-2 text-base sm:text-lg text-black/75 dark:text-white/75">
            Search by dish, family member, or ingredient.
          </p>
        </div>

        {onOpenAddRecipe && (
          <button
            type="button"
            onClick={onOpenAddRecipe}
            className="btn-pill-shadow text-sm sm:text-base gap-1.5 self-start sm:self-auto cursor-pointer"
          >
            <Plus className="w-4 h-4" strokeWidth={2.6} />
            <span>Add Dish</span>
          </button>
        )}
      </div>

      {/* Search + Category + Favorites + More Filters */}
      <div className="space-y-4 mb-8">
        <div className="relative">
          <Search
            className="w-5 h-5 text-black/60 dark:text-white/60 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={2.2}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try Nani, rajma, potato, chai..."
            aria-label="Search recipes"
            className="w-full min-h-[52px] pl-12 pr-12 rounded-2xl border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white placeholder:text-black/45 dark:placeholder:text-white/45 text-base font-medium focus:outline-none focus:ring-2 focus:ring-[#FFC107]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center text-black dark:text-white hover:bg-[#FFC107] hover:text-black transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={2.4} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-[44px] px-4 rounded-full border-2 border-black dark:border-white text-sm sm:text-base font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FFC107] text-black shadow-[3px_3px_0px_#000000] dark:shadow-[3px_3px_0px_#FFFFFF]'
                    : 'bg-white dark:bg-black text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-[#FFC107] dark:hover:text-black'
                }`}
              >
                {cat}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setOnlyFavorites((v) => !v)}
            aria-pressed={onlyFavorites}
            className={`group inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border-2 border-black dark:border-white text-sm sm:text-base font-semibold transition-colors cursor-pointer ${
              onlyFavorites
                ? 'bg-[#EC4899] text-white shadow-[3px_3px_0px_#000000] dark:shadow-[3px_3px_0px_#FFFFFF]'
                : 'bg-white dark:bg-black text-black dark:text-white hover:bg-[#EC4899] hover:text-white'
            }`}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${!onlyFavorites && favorites.length > 0 ? 'text-[#EC4899] group-hover:text-white' : ''}`}
              strokeWidth={2.4}
              fill={onlyFavorites || favorites.length > 0 ? 'currentColor' : 'none'}
            />
            <span>Favorites ({favorites.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            aria-expanded={showFilters}
            className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border-2 border-black dark:border-white text-sm sm:text-base font-semibold transition-colors cursor-pointer ${
              showFilters || activeExtraCount > 0
                ? 'bg-black dark:bg-[#FFC107] text-[#FFC107] dark:text-black'
                : 'bg-white dark:bg-black text-black dark:text-white hover:bg-[#FFC107] hover:text-black'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" strokeWidth={2.3} />
            <span>Filters{activeExtraCount > 0 ? ` (${activeExtraCount})` : ''}</span>
          </button>
        </div>

        {/* Extra Filters Panel */}
        {showFilters && (
          <div className="rounded-2xl border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 shadow-[4px_4px_0px_#000000] dark:shadow-[4px_4px_0px_#FFC107]">
            <CustomSelect
              id="filter-maker"
              label="Made by"
              value={maker}
              onChange={setMaker}
              options={makers.map((m) => ({
                value: m,
                label: m === 'All' ? 'Everyone in family' : m,
              }))}
            />

            <CustomSelect
              id="filter-time"
              label="Cooking time"
              value={maxTime}
              onChange={setMaxTime}
              options={[
                { value: 'all', label: 'Any time' },
                { value: '25', label: 'Quick (25 min or less)' },
                { value: '40', label: 'Under 40 min' },
              ]}
            />

            <CustomSelect
              id="filter-sort"
              label="Sort by"
              value={sortBy}
              onChange={setSortBy}
              options={[
                { value: 'default', label: 'Family order' },
                { value: 'fastest', label: 'Fastest first' },
                { value: 'az', label: 'Name (A–Z)' },
              ]}
            />
          </div>
        )}
      </div>

      {/* Results count + quick reset */}
      <div className="flex items-center justify-between gap-3 mb-5">
        <p className="text-sm font-semibold text-black/65 dark:text-white/65">
          Showing {filtered.length} {filtered.length === 1 ? 'dish' : 'dishes'}
        </p>
        {(query || category !== 'All' || onlyFavorites || activeExtraCount > 0) && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-bold underline underline-offset-4 text-black dark:text-[#FFC107] hover:opacity-75 cursor-pointer"
          >
            Reset all filters
          </button>
        )}
      </div>

      {/* Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border-2 border-black dark:border-white bg-white dark:bg-black p-8 sm:p-12 text-center shadow-[5px_5px_0px_#000000] dark:shadow-[5px_5px_0px_#FFC107]">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#FFC107] border-2 border-black flex items-center justify-center mb-4">
            <UtensilsCrossed className="w-7 h-7 text-black" strokeWidth={2.2} />
          </div>
          <h2 className="text-2xl font-bold text-black dark:text-white">
            {onlyFavorites && favorites.length === 0
              ? 'No favorites saved yet'
              : 'No dishes found'}
          </h2>
          <p className="mt-2 text-base text-black/75 dark:text-white/75 max-w-md mx-auto">
            {onlyFavorites && favorites.length === 0
              ? 'Tap the heart on any family dish to save it here for quick access.'
              : `Nothing matched ${query ? `"${query}"` : 'your current filters'}.`}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-pill-shadow mt-6 text-base cursor-pointer"
          >
            Show All Dishes
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              isFavorite={favoriteSet.has(recipe.id)}
              onToggleFavorite={onToggleFavorite}
              onSelect={(id) => onSelectRecipe(id)}
            />
          ))}
        </div>
      )}
    </main>
  );
}
