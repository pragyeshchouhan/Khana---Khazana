import { Clock, Users, Heart } from 'lucide-react';
import DishImage from './DishImage';

export default function RecipeCard({
  recipe,
  onSelect,
  isFavorite = false,
  onToggleFavorite,
  large = false,
}) {
  return (
    <article
      onClick={() => onSelect(recipe.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(recipe.id);
        }
      }}
      className="group cursor-pointer rounded-3xl border-2 border-black dark:border-white bg-white dark:bg-black overflow-hidden shadow-[5px_5px_0px_#000000] dark:shadow-[5px_5px_0px_#FFC107] hover:-translate-y-1 transition-transform duration-200 flex flex-col h-full"
    >
      {/* Big food photo as hero */}
      <div
        className={`relative w-full bg-black overflow-hidden border-b-2 border-black dark:border-white ${
          large ? 'aspect-[16/10]' : 'aspect-[4/3]'
        }`}
      >
        <DishImage
          src={recipe.image}
          alt={recipe.title}
          className="group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 right-16 flex flex-wrap gap-2">
          <span className="px-3 py-1 rounded-full bg-[#FFC107] border-2 border-black text-black text-xs font-bold">
            Made by {recipe.madeBy}
          </span>
          <span className="px-3 py-1 rounded-full bg-white border-2 border-black text-black text-xs font-semibold">
            {recipe.category}
          </span>
        </div>

        {onToggleFavorite && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(recipe.id);
            }}
            aria-label={isFavorite ? `Remove ${recipe.title} from favorites` : `Save ${recipe.title} to favorites`}
            aria-pressed={isFavorite}
            className={`absolute top-3 right-3 w-11 h-11 rounded-full border-2 border-black flex items-center justify-center transition-all hover:scale-105 cursor-pointer ${
              isFavorite ? 'bg-[#EC4899] text-white' : 'bg-white text-black'
            }`}
          >
            <Heart
              className="w-5 h-5"
              strokeWidth={2.3}
              fill={isFavorite ? 'currentColor' : 'none'}
            />
          </button>
        )}
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-black dark:text-white leading-snug">
            {recipe.title}
          </h3>
          <p className="mt-2 text-sm sm:text-base text-black/75 dark:text-white/75 leading-relaxed line-clamp-2">
            &ldquo;{recipe.story}&rdquo;
          </p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-black/15 dark:border-white/20 text-xs sm:text-sm font-semibold text-black dark:text-white">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-4 h-4" strokeWidth={2.2} />
            {recipe.totalTime} min
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="w-4 h-4" strokeWidth={2.2} />
            {recipe.servings} servings
          </span>
          <span className="px-3 py-1 rounded-full bg-black dark:bg-white text-white dark:text-black group-hover:bg-[#FFC107] group-hover:text-black transition-colors">
            Open
          </span>
        </div>
      </div>
    </article>
  );
}
