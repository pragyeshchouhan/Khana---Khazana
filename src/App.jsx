import { useState, useEffect, useMemo, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  loadRecipes,
  saveRecipes,
  loadFavorites,
  saveFavorites,
  loadShoppingList,
  saveShoppingList,
  mergeIngredientsIntoList,
} from './utils/storage';
import { getRouteFromUrl, buildPageUrl } from './utils/navigation';
import Header from './components/Header';
import Hero from './components/Hero';
import StorySection from './components/StorySection';
import RecipeCard from './components/RecipeCard';
import RecipeList from './components/RecipeList';
import RecipeDetail from './components/RecipeDetail';
import ShoppingList from './components/ShoppingList';
import AddRecipeForm from './components/AddRecipeForm';
import AboutSection from './components/AboutSection';
import Background3D from './components/Background3D';
import ScrollTopButton from './components/ScrollTopButton';
import Footer from './components/Footer';

const DARK_MODE_KEY = 'khana_khazana_dark_v1';

export default function App() {
  const initialRoute = getRouteFromUrl();
  const [recipes, setRecipes] = useState(() => loadRecipes());
  const [favorites, setFavorites] = useState(() => loadFavorites());
  const [shoppingList, setShoppingList] = useState(() => loadShoppingList());
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem(DARK_MODE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [view, setView] = useState(initialRoute.view);
  const [selectedId, setSelectedId] = useState(initialRoute.selectedId);

  const selectedRecipe = useMemo(
    () => recipes.find((r) => r.id === selectedId) || null,
    [recipes, selectedId]
  );
  const featuredRecipes = useMemo(
    () => recipes.filter((r) => r.featured),
    [recipes]
  );
  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);

  useEffect(() => {
    saveRecipes(recipes);
  }, [recipes]);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  useEffect(() => {
    saveShoppingList(shoppingList);
  }, [shoppingList]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(DARK_MODE_KEY, String(darkMode));
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  // Keep all open tabs in sync when localStorage changes
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === 'khana_khazana_recipes_v1') setRecipes(loadRecipes());
      else if (e.key === 'khana_khazana_favorites_v1') setFavorites(loadFavorites());
      else if (e.key === 'khana_khazana_shopping_v1') setShoppingList(loadShoppingList());
      else if (e.key === DARK_MODE_KEY) {
        setDarkMode(e.newValue === 'true');
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Keep browser Back/Forward buttons in sync
  useEffect(() => {
    const onPopState = () => {
      const next = getRouteFromUrl();
      setView(next.view);
      setSelectedId(next.selectedId);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((page, id = null, hash = '') => {
    const url = `${buildPageUrl(page, id)}${hash}`;
    window.history.pushState(null, '', url);
    setView(page);
    setSelectedId(id);

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.querySelector(hash);
        if (el) {
          const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const openDetail = useCallback((id) => navigate('detail', id), [navigate]);
  const openList = useCallback(() => navigate('list'), [navigate]);
  const openShopping = useCallback(() => navigate('shopping'), [navigate]);
  const openAdd = useCallback(() => navigate('add'), [navigate]);
  const openHome = useCallback(() => navigate('home'), [navigate]);

  const handleSaveNewRecipe = (newRecipe) => {
    const updated = [newRecipe, ...recipes];
    saveRecipes(updated);
    setRecipes(updated);
    setSelectedId(newRecipe.id);
    setView('detail');
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}?page=recipe&id=${encodeURIComponent(newRecipe.id)}`
    );
  };

  const handleToggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToShoppingList = (scaledIngredients, recipeTitle) => {
    setShoppingList((prev) =>
      mergeIngredientsIntoList(prev, scaledIngredients, recipeTitle)
    );
  };

  const handleToggleItem = (id) => {
    setShoppingList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleRemoveItem = (id) => {
    setShoppingList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearChecked = () => {
    setShoppingList((prev) => prev.filter((item) => !item.checked));
  };

  const handleClearAll = () => {
    setShoppingList([]);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white transition-colors">
      <Background3D darkMode={darkMode} />
      <div className="relative z-10 flex flex-col flex-1">
        <Header
          view={view}
          shoppingCount={shoppingList.length}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onNavigate={navigate}
        />

      {view === 'detail' ? (
        selectedRecipe ? (
          <div className="flex-1">
            <RecipeDetail
              recipe={selectedRecipe}
              isFavorite={favoriteSet.has(selectedRecipe.id)}
              onToggleFavorite={handleToggleFavorite}
              onBack={openList}
              onAddToShoppingList={handleAddToShoppingList}
              onOpenShoppingList={openShopping}
            />
          </div>
        ) : (
          <main className="flex-1 max-w-xl mx-auto px-4 py-16 text-center space-y-4">
            <h1 className="text-3xl font-bold">Recipe not found</h1>
            <button
              type="button"
              onClick={openHome}
              className="btn-pill-shadow cursor-pointer"
            >
              Go Home
            </button>
          </main>
        )
      ) : view === 'list' ? (
        <div className="flex-1">
          <RecipeList
            recipes={recipes}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectRecipe={openDetail}
            onOpenAddRecipe={openAdd}
          />
        </div>
      ) : view === 'add' ? (
        <div className="flex-1">
          <AddRecipeForm
            onSave={handleSaveNewRecipe}
            onCancel={openList}
          />
        </div>
      ) : view === 'shopping' ? (
        <div className="flex-1">
          <ShoppingList
            items={shoppingList}
            onToggleItem={handleToggleItem}
            onRemoveItem={handleRemoveItem}
            onClearChecked={handleClearChecked}
            onClearAll={handleClearAll}
            onBrowseRecipes={openList}
          />
        </div>
      ) : (
        <main className="flex-1">
          <Hero
            recipes={recipes}
            onSelectRecipe={openDetail}
            onViewAll={openList}
          />

          <StorySection />

          {/* Featured Family Dishes section — varied asymmetric grid */}
          <section id="featured" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="text-[clamp(32px,6vw,56px)] font-bold tracking-tight leading-none text-black dark:text-white">
                  Featured Dishes
                </h2>
                <p className="mt-2 text-base sm:text-lg text-black/75 dark:text-white/75">
                  Start with the family favourites, or browse all {recipes.length} recipes.
                </p>
              </div>
              <button
                type="button"
                onClick={openList}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border-2 border-black bg-[#FFC107] text-black font-semibold text-sm sm:text-base self-start sm:self-auto hover:-translate-y-0.5 transition-transform cursor-pointer"
              >
                <span>See all {recipes.length} recipes</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredRecipes.map((recipe, idx) => (
                <div
                  key={recipe.id}
                  className={idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''}
                >
                  <RecipeCard
                    recipe={recipe}
                    large={idx === 0}
                    isFavorite={favoriteSet.has(recipe.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onSelect={openDetail}
                  />
                </div>
              ))}
            </div>
          </section>

          <AboutSection />
        </main>
      )}

        <ScrollTopButton />
        <Footer onNavigate={navigate} />
      </div>
    </div>
  );
}
