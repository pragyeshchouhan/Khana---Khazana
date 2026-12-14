import { INITIAL_RECIPES } from '../data/recipes';

const RECIPES_KEY = 'khana_khazana_recipes_v1';
const FAVORITES_KEY = 'khana_khazana_favorites_v1';
const SHOPPING_KEY = 'khana_khazana_shopping_v1';

export function loadRecipes() {
  try {
    const raw = localStorage.getItem(RECIPES_KEY);
    if (!raw) {
      localStorage.setItem(RECIPES_KEY, JSON.stringify(INITIAL_RECIPES));
      return INITIAL_RECIPES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_RECIPES;
  } catch {
    return INITIAL_RECIPES;
  }
}

export function saveRecipes(recipes) {
  try {
    localStorage.setItem(RECIPES_KEY, JSON.stringify(recipes));
  } catch {
    // ignore storage quota errors
  }
}

export function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveFavorites(favorites) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch {
    // ignore storage quota errors
  }
}

export function loadShoppingList() {
  try {
    const raw = localStorage.getItem(SHOPPING_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveShoppingList(items) {
  try {
    localStorage.setItem(SHOPPING_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

export function mergeIngredientsIntoList(existingList, ingredientsToAdd, recipeTitle) {
  const next = existingList.map((item) => ({
    ...item,
    sources: Array.isArray(item.sources) ? [...item.sources] : [],
  }));

  // Index existing items in O(N) so each merge lookup is O(1) -> O(N + M) total
  const byKey = new Map();
  for (const item of next) {
    const key = `${item.name.trim().toLowerCase()}__${(item.unit || '').trim().toLowerCase()}`;
    if (!byKey.has(key)) byKey.set(key, item);
  }

  for (const ing of ingredientsToAdd) {
    const normName = ing.name.trim().toLowerCase();
    const normUnit = (ing.unit || '').trim().toLowerCase();
    const key = `${normName}__${normUnit}`;
    const match = byKey.get(key);

    if (match) {
      match.amount = Math.round((match.amount + ing.amount) * 100) / 100;
      match.checked = false;
      if (recipeTitle && !match.sources.includes(recipeTitle)) {
        match.sources.push(recipeTitle);
      }
    } else {
      const created = {
        id: `${normName}__${normUnit}__${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name: ing.name.trim(),
        amount: Math.round(ing.amount * 100) / 100,
        unit: ing.unit || '',
        checked: false,
        sources: recipeTitle ? [recipeTitle] : [],
      };
      next.push(created);
      byKey.set(key, created);
    }
  }

  return next;
}
