import { Check, Trash2, ShoppingBag } from 'lucide-react';

function formatAmount(value) {
  if (!Number.isFinite(value)) return '';
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
}

export default function ShoppingList({
  items,
  onToggleItem,
  onRemoveItem,
  onClearChecked,
  onClearAll,
  onBrowseRecipes,
}) {
  const checkedCount = items.filter((i) => i.checked).length;

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-[clamp(36px,8vw,60px)] font-bold tracking-tight leading-[0.98] text-black dark:text-white">
            Shopping List
          </h1>
          <p className="mt-2 text-base sm:text-lg text-black/75 dark:text-white/75">
            {items.length === 0
              ? 'Add ingredients straight from any family recipe.'
              : `${items.length} ${items.length === 1 ? 'item' : 'items'} (${checkedCount} ticked off)`}
          </p>
        </div>

        {items.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {checkedCount > 0 && (
              <button
                type="button"
                onClick={onClearChecked}
                className="min-h-[44px] px-4 rounded-full border-2 border-black bg-[#FFC107] text-black text-sm font-semibold hover:-translate-y-0.5 transition-transform cursor-pointer"
              >
                Clear ticked ({checkedCount})
              </button>
            )}
            <button
              type="button"
              onClick={onClearAll}
              className="min-h-[44px] px-4 rounded-full border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white text-sm font-semibold hover:bg-black hover:text-white dark:hover:bg-[#FFC107] dark:hover:text-black transition-colors cursor-pointer"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border-2 border-black dark:border-white bg-white dark:bg-black p-8 sm:p-12 text-center shadow-[5px_5px_0px_#000000] dark:shadow-[5px_5px_0px_#FFC107]">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#FFC107] border-2 border-black flex items-center justify-center mb-4">
            <ShoppingBag className="w-7 h-7 text-black" strokeWidth={2.2} />
          </div>
          <h2 className="text-2xl font-bold text-black dark:text-white">Your list is empty</h2>
          <p className="mt-2 text-base text-black/75 dark:text-white/75 max-w-md mx-auto">
            Open any dish and tap &ldquo;Add to Shopping List&rdquo; to bring all its ingredients here. Duplicate items merge automatically.
          </p>
          <button
            type="button"
            onClick={onBrowseRecipes}
            className="btn-pill-shadow mt-6 text-base cursor-pointer"
          >
            Browse Family Dishes
          </button>
        </div>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className={`rounded-2xl border-2 border-black dark:border-white p-3 sm:p-4 flex items-center justify-between gap-3 transition-colors ${
                item.checked
                  ? 'bg-black/5 dark:bg-white/10'
                  : 'bg-white dark:bg-black shadow-[3px_3px_0px_#000000] dark:shadow-[3px_3px_0px_#FFC107]'
              }`}
            >
              <button
                type="button"
                onClick={() => onToggleItem(item.id)}
                aria-pressed={item.checked}
                className="flex items-center gap-3.5 flex-1 text-left min-h-[44px] cursor-pointer"
              >
                <span
                  className={`shrink-0 w-7 h-7 rounded-lg border-2 border-black dark:border-white flex items-center justify-center transition-colors ${
                    item.checked ? 'bg-[#FFC107] text-black' : 'bg-white dark:bg-black'
                  }`}
                >
                  {item.checked && <Check className="w-4 h-4" strokeWidth={3} />}
                </span>

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-base sm:text-lg font-semibold leading-snug ${
                      item.checked
                        ? 'line-through text-black/45 dark:text-white/45'
                        : 'text-black dark:text-white'
                    }`}
                  >
                    {item.name}
                  </p>
                  {item.sources && item.sources.length > 0 && (
                    <p className="text-xs text-black/60 dark:text-white/60 truncate mt-0.5">
                      For: {item.sources.join(', ')}
                    </p>
                  )}
                </div>

                <span
                  className={`shrink-0 font-bold px-3 py-1 rounded-full text-sm border border-black dark:border-white ${
                    item.checked
                      ? 'bg-white dark:bg-black text-black/45 dark:text-white/45 border-black/30 dark:border-white/30'
                      : 'bg-[#FFC107] text-black'
                  }`}
                >
                  {formatAmount(item.amount)} {item.unit}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onRemoveItem(item.id)}
                aria-label={`Remove ${item.name}`}
                className="shrink-0 w-11 h-11 rounded-xl border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-[#FFC107] dark:hover:text-black flex items-center justify-center transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" strokeWidth={2.3} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

