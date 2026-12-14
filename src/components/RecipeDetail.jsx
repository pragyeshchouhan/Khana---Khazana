import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Clock,
  Users,
  ChefHat,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Check,
  Flame,
  Heart,
  Share2,
} from 'lucide-react';
import DishImage from './DishImage';
import CookMode from './CookMode';

function formatQuantity(value) {
  if (!Number.isFinite(value)) return '';
  const rounded = Math.round(value * 100) / 100;
  const whole = Math.floor(rounded);
  const frac = Math.round((rounded - whole) * 100) / 100;

  let fracStr = '';
  if (Math.abs(frac - 0.25) < 0.02) fracStr = '¼';
  else if (Math.abs(frac - 0.5) < 0.02) fracStr = '½';
  else if (Math.abs(frac - 0.75) < 0.02) fracStr = '¾';
  else if (Math.abs(frac - 0.33) < 0.03) fracStr = '⅓';
  else if (Math.abs(frac - 0.67) < 0.03) fracStr = '⅔';

  if (fracStr) {
    return whole > 0 ? `${whole}${fracStr}` : fracStr;
  }
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
}

export default function RecipeDetail({
  recipe,
  isFavorite = false,
  onToggleFavorite,
  onBack,
  onAddToShoppingList,
  onOpenShoppingList,
}) {
  const [servings, setServings] = useState(recipe?.servings || 4);
  const [added, setAdded] = useState(false);
  const [cookModeOpen, setCookModeOpen] = useState(false);
  const [checkedIngredients, setCheckedIngredients] = useState(() => new Set());
  const [doneSteps, setDoneSteps] = useState(() => new Set());
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setServings(recipe?.servings || 4);
    setAdded(false);
    setCookModeOpen(false);
    setCheckedIngredients(new Set());
    setDoneSteps(new Set());
    setCopied(false);
  }, [recipe?.id, recipe?.servings]);

  if (!recipe) return null;

  const baseServings = recipe.servings || 1;
  const ratio = servings / baseServings;
  const isScaled = servings !== baseServings;

  const decrement = () => {
    setServings((s) => Math.max(1, s - 1));
    setAdded(false);
  };
  const increment = () => {
    setServings((s) => Math.min(24, s + 1));
    setAdded(false);
  };

  const handleAddAll = () => {
    const scaled = recipe.ingredients.map((ing) => ({
      ...ing,
      amount: Math.round(ing.amount * ratio * 100) / 100,
    }));
    onAddToShoppingList(scaled, recipe.title);
    setAdded(true);
  };

  const toggleIngredientCheck = (idx) => {
    setCheckedIngredients((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const toggleStepDone = (idx) => {
    setDoneSteps((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white font-semibold text-sm hover:bg-[#FFC107] hover:text-black transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2.4} />
          <span>Back to dishes</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white font-semibold text-sm hover:bg-[#FFC107] hover:text-black transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" strokeWidth={2.5} />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" strokeWidth={2.3} />
                <span>Share</span>
              </>
            )}
          </button>

          {onToggleFavorite && (
            <button
              type="button"
              onClick={() => onToggleFavorite(recipe.id)}
              aria-pressed={isFavorite}
              className={`inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border-2 border-black dark:border-white font-semibold text-sm transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-[#EC4899] text-white'
                  : 'bg-white dark:bg-black text-black dark:text-white hover:bg-[#EC4899] hover:text-white'
              }`}
            >
              <Heart
                className="w-4 h-4"
                strokeWidth={2.4}
                fill={isFavorite ? 'currentColor' : 'none'}
              />
              <span>{isFavorite ? 'Favorited' : 'Favorite'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Big photo hero */}
      <div className="rounded-3xl border-2 border-black dark:border-white overflow-hidden shadow-[6px_6px_0px_#000000] dark:shadow-[6px_6px_0px_#FFC107] bg-black aspect-[16/10] sm:aspect-[16/9]">
        <DishImage src={recipe.image} alt={recipe.title} priority />
      </div>

      {/* Title + Made by + Story */}
      <div className="mt-6 sm:mt-8">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFC107] border-2 border-black text-black text-sm font-bold">
            <ChefHat className="w-4 h-4" strokeWidth={2.2} />
            Made by {recipe.madeBy}
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white dark:bg-black border-2 border-black dark:border-white text-black dark:text-white text-sm font-semibold">
            {recipe.category}
          </span>
        </div>

        <h1 className="text-[clamp(32px,7vw,56px)] font-bold tracking-tight leading-[1.02] text-black dark:text-white">
          {recipe.title}
        </h1>

        <div className="mt-5 p-5 sm:p-6 rounded-2xl bg-[#FFC107]/25 dark:bg-[#FFC107]/15 border-2 border-black dark:border-[#FFC107]">
          <p className="text-xs font-bold uppercase tracking-wider text-black/70 dark:text-[#FFC107] mb-1">
            The story behind this dish
          </p>
          <p className="text-base sm:text-lg text-black dark:text-white leading-relaxed font-medium">
            &ldquo;{recipe.story}&rdquo;
          </p>
        </div>

        {/* Time & Servings strip */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="rounded-2xl border-2 border-black dark:border-white p-3.5 sm:p-4 bg-white dark:bg-black">
            <p className="text-xs font-semibold text-black/60 dark:text-white/60">Prep</p>
            <p className="text-lg sm:text-xl font-bold text-black dark:text-white mt-0.5">
              {recipe.prepTime} min
            </p>
          </div>

          <div className="rounded-2xl border-2 border-black dark:border-white p-3.5 sm:p-4 bg-white dark:bg-black">
            <p className="text-xs font-semibold text-black/60 dark:text-white/60 inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" strokeWidth={2.2} />
              Total
            </p>
            <p className="text-lg sm:text-xl font-bold text-black dark:text-white mt-0.5">
              {recipe.totalTime} min
            </p>
          </div>

          <div className="col-span-2 sm:col-span-1 rounded-2xl border-2 border-black p-3.5 sm:p-4 bg-[#FFC107] flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-black/75 inline-flex items-center gap-1">
                <Users className="w-3.5 h-3.5" strokeWidth={2.3} />
                Servings
              </p>
              <p className="text-xl font-extrabold text-black leading-tight">
                {servings}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={decrement}
                disabled={servings <= 1}
                aria-label="Decrease servings"
                className="w-11 h-11 rounded-full border-2 border-black bg-white text-black flex items-center justify-center disabled:opacity-40 hover:bg-black hover:text-white transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" strokeWidth={2.5} />
              </button>
              <button
                type="button"
                onClick={increment}
                disabled={servings >= 24}
                aria-label="Increase servings"
                className="w-11 h-11 rounded-full border-2 border-black bg-white text-black flex items-center justify-center disabled:opacity-40 hover:bg-black hover:text-white transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Ingredients & Steps */}
      <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-12 gap-8">
        <section className="md:col-span-5">
          <div className="rounded-3xl border-2 border-black dark:border-white p-5 sm:p-6 bg-white dark:bg-black shadow-[4px_4px_0px_#000000] dark:shadow-[4px_4px_0px_#FFC107]">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="text-2xl font-bold tracking-tight text-black dark:text-white">
                Ingredients
              </h2>
              {isScaled && (
                <button
                  type="button"
                  onClick={() => {
                    setServings(baseServings);
                    setAdded(false);
                  }}
                  className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-full border border-black dark:border-white bg-[#FFC107]/40 dark:bg-[#FFC107] text-xs font-bold text-black hover:bg-[#FFC107] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={2.3} />
                  Reset ({baseServings})
                </button>
              )}
            </div>
            <ul className="divide-y divide-black/15 dark:divide-white/20">
              {recipe.ingredients.map((item, idx) => {
                const isChecked = checkedIngredients.has(idx);
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => toggleIngredientCheck(idx)}
                      aria-pressed={isChecked}
                      className="w-full py-3 flex items-center justify-between gap-3 text-base text-left cursor-pointer group"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`shrink-0 w-5 h-5 rounded-md border-2 border-black dark:border-white flex items-center justify-center transition-colors ${
                            isChecked ? 'bg-[#FFC107] text-black' : 'bg-transparent'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                        </span>
                        <span
                          className={`font-medium transition-colors ${
                            isChecked
                              ? 'line-through text-black/45 dark:text-white/45'
                              : 'text-black dark:text-white group-hover:text-black/75 dark:group-hover:text-white/80'
                          }`}
                        >
                          {item.name}
                        </span>
                      </span>
                      <span
                        className={`shrink-0 font-bold text-black px-2.5 py-0.5 rounded-full text-sm transition-opacity ${
                          isChecked
                            ? 'bg-black/10 dark:bg-white/15 text-black/50 dark:text-white/50'
                            : 'bg-[#FFC107]/40 dark:bg-[#FFC107]'
                        }`}
                      >
                        {formatQuantity(item.amount * ratio)} {item.unit}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 pt-4 border-t-2 border-black/15 dark:border-white/20 space-y-2">
              <button
                type="button"
                onClick={handleAddAll}
                className="btn-pill-shadow w-full text-sm sm:text-base gap-2 cursor-pointer"
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={2.6} />
                    <span>Added to Shopping List</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" strokeWidth={2.3} />
                    <span>Add All to Shopping List</span>
                  </>
                )}
              </button>

              {added && (
                <button
                  type="button"
                  onClick={onOpenShoppingList}
                  className="w-full min-h-[44px] rounded-full border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white font-semibold text-sm hover:bg-black hover:text-white dark:hover:bg-[#FFC107] dark:hover:text-black transition-colors cursor-pointer"
                >
                  Open Shopping List
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="md:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-2xl font-bold tracking-tight text-black dark:text-white">
              Steps
            </h2>
            <button
              type="button"
              onClick={() => setCookModeOpen(true)}
              className="btn-pill-shadow text-sm sm:text-base gap-2 cursor-pointer"
            >
              <Flame className="w-4 h-4" strokeWidth={2.4} />
              <span>Start Cook Mode</span>
            </button>
          </div>
          <ol className="space-y-4">
            {recipe.steps.map((step, idx) => {
              const isDone = doneSteps.has(idx);
              return (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => toggleStepDone(idx)}
                    aria-pressed={isDone}
                    className={`w-full text-left flex gap-4 p-4 sm:p-5 rounded-2xl border-2 border-black dark:border-white transition-all cursor-pointer ${
                      isDone
                        ? 'bg-black/5 dark:bg-white/10 opacity-70'
                        : 'bg-white dark:bg-black hover:shadow-[3px_3px_0px_#000000] dark:hover:shadow-[3px_3px_0px_#FFC107]'
                    }`}
                  >
                    <span
                      className={`shrink-0 w-9 h-9 rounded-full border-2 border-black font-extrabold flex items-center justify-center text-base transition-colors ${
                        isDone
                          ? 'bg-black text-[#FFC107] dark:bg-white dark:text-black'
                          : 'bg-[#FFC107] text-black'
                      }`}
                    >
                      {isDone ? <Check className="w-4 h-4" strokeWidth={3} /> : idx + 1}
                    </span>
                    <p
                      className={`text-base sm:text-lg leading-relaxed pt-0.5 ${
                        isDone
                          ? 'line-through text-black/55 dark:text-white/55'
                          : 'text-black dark:text-white'
                      }`}
                    >
                      {step}
                    </p>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      </div>

      {cookModeOpen && (
        <CookMode recipe={recipe} onClose={() => setCookModeOpen(false)} />
      )}
    </main>
  );
}
