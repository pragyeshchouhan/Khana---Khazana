import { useRef, useState } from 'react';
import { ArrowLeft, Plus, Trash2, Upload, X } from 'lucide-react';
import CustomSelect from './CustomSelect';

const CATEGORIES = ['Breakfast', 'Main', 'Snacks', 'Dessert'];

function compressImageToDataUrl(file, maxWidth = 900) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function AddRecipeForm({ onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [madeBy, setMadeBy] = useState('');
  const [story, setStory] = useState('');
  const [category, setCategory] = useState('Main');
  const [prepTime, setPrepTime] = useState('15');
  const [cookTime, setCookTime] = useState('25');
  const [servings, setServings] = useState('4');
  const [image, setImage] = useState('');
  const [ingredients, setIngredients] = useState([
    { name: '', amount: '1', unit: 'cup' },
  ]);
  const [steps, setSteps] = useState(['']);
  const [error, setError] = useState('');
  const errorRef = useRef(null);

  const showValidationError = (msg) => {
    setError(msg);
    requestAnimationFrame(() => {
      errorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setImage(dataUrl);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to load photo.');
    }
  };

  const updateIngredient = (idx, field, value) => {
    setIngredients((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
    );
  };

  const addIngredientRow = () => {
    setIngredients((prev) => [...prev, { name: '', amount: '1', unit: '' }]);
  };

  const removeIngredientRow = (idx) => {
    setIngredients((prev) =>
      prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev
    );
  };

  const updateStep = (idx, value) => {
    setSteps((prev) => prev.map((s, i) => (i === idx ? value : s)));
  };

  const addStepRow = () => {
    setSteps((prev) => [...prev, '']);
  };

  const removeStepRow = (idx) => {
    setSteps((prev) =>
      prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanMaker = madeBy.trim();
    const cleanStory = story.trim();

    if (!cleanTitle || !cleanMaker || !cleanStory) {
      showValidationError('Please fill in the dish name, who made it, and its story.');
      return;
    }

    const cleanIngredients = ingredients
      .map((ing) => {
        const parsedAmount = parseFloat(ing.amount);
        return {
          name: ing.name.trim(),
          amount: Number.isFinite(parsedAmount) && parsedAmount >= 0 ? parsedAmount : 1,
          unit: ing.unit.trim(),
        };
      })
      .filter((ing) => ing.name.length > 0);

    if (cleanIngredients.length === 0) {
      showValidationError('Add at least one ingredient.');
      return;
    }

    const cleanSteps = steps.map((s) => s.trim()).filter((s) => s.length > 0);
    if (cleanSteps.length === 0) {
      showValidationError('Add at least one cooking step.');
      return;
    }

    const prep = Math.max(0, parseInt(prepTime, 10) || 0);
    const cook = Math.max(0, parseInt(cookTime, 10) || 0);
    const serv = Math.max(1, parseInt(servings, 10) || 4);

    const newRecipe = {
      id: `custom-${Date.now()}`,
      title: cleanTitle,
      category,
      madeBy: cleanMaker,
      story: cleanStory,
      prepTime: prep,
      cookTime: cook,
      totalTime: prep + cook,
      servings: serv,
      featured: false,
      image,
      ingredients: cleanIngredients,
      steps: cleanSteps,
    };

    onSave(newRecipe);
  };

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <button
        type="button"
        onClick={onCancel}
        className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white font-semibold text-sm hover:bg-[#FFC107] hover:text-black transition-colors mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" strokeWidth={2.4} />
        <span>Cancel</span>
      </button>

      <h1 className="text-[clamp(32px,7vw,52px)] font-bold tracking-tight leading-none text-black dark:text-white mb-2">
        Add a Family Dish
      </h1>
      <p className="text-base sm:text-lg text-black/75 dark:text-white/75 mb-8">
        Save it to your browser so it never gets forgotten.
      </p>

      {error && (
        <div
          ref={errorRef}
          role="alert"
          className="mb-6 p-4 rounded-2xl border-2 border-black bg-[#FFC107] text-black font-semibold text-sm sm:text-base"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Photo upload */}
        <div className="rounded-3xl border-2 border-black dark:border-white p-5 bg-white dark:bg-black shadow-[4px_4px_0px_#000000] dark:shadow-[4px_4px_0px_#FFC107]">
          <label className="block text-sm font-bold text-black dark:text-white mb-3">
            Dish Photo (optional)
          </label>

          {image ? (
            <div className="relative rounded-2xl overflow-hidden border-2 border-black dark:border-white aspect-[16/10] bg-black">
              <img
                src={image}
                alt="Uploaded dish preview"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setImage('')}
                aria-label="Remove photo"
                className="absolute top-3 right-3 w-11 h-11 rounded-full border-2 border-black bg-white text-black hover:bg-[#FFC107] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={2.4} />
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center min-h-[140px] rounded-2xl border-2 border-dashed border-black dark:border-white bg-black/5 dark:bg-white/5 hover:bg-[#FFC107]/25 transition-colors cursor-pointer p-4 text-center">
              <Upload className="w-7 h-7 text-black dark:text-white mb-2" strokeWidth={2.2} />
              <span className="font-semibold text-black dark:text-white text-sm sm:text-base">
                Tap to upload a photo from your phone or computer
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="sr-only"
              />
            </label>
          )}
        </div>

        {/* Core details */}
        <div className="rounded-3xl border-2 border-black dark:border-white p-5 sm:p-6 bg-white dark:bg-black shadow-[4px_4px_0px_#000000] dark:shadow-[4px_4px_0px_#FFC107] space-y-4">
          <div>
            <label htmlFor="dish-title" className="block text-sm font-bold text-black dark:text-white mb-1.5">
              Dish Name *
            </label>
            <input
              id="dish-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Dadi's Besan Ladoo"
              className="w-full min-h-[48px] px-4 rounded-xl border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white placeholder:text-black/45 dark:placeholder:text-white/45 font-medium focus:outline-none focus:ring-2 focus:ring-[#FFC107]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="made-by" className="block text-sm font-bold text-black dark:text-white mb-1.5">
                Made by *
              </label>
              <input
                id="made-by"
                type="text"
                value={madeBy}
                onChange={(e) => setMadeBy(e.target.value)}
                placeholder="e.g. Nani, Papa, Mummy"
                className="w-full min-h-[48px] px-4 rounded-xl border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white placeholder:text-black/45 dark:placeholder:text-white/45 font-medium focus:outline-none focus:ring-2 focus:ring-[#FFC107]"
              />
            </div>

            <div>
              <label htmlFor="dish-category" className="block text-sm font-bold text-black dark:text-white mb-1.5">
                Category
              </label>
              <CustomSelect
                id="dish-category"
                value={category}
                onChange={setCategory}
                options={CATEGORIES.map((c) => ({ value: c, label: c }))}
              />
            </div>
          </div>

          <div>
            <label htmlFor="dish-story" className="block text-sm font-bold text-black dark:text-white mb-1.5">
              Story behind this dish *
            </label>
            <textarea
              id="dish-story"
              rows={3}
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="Why does your family love this dish?"
              className="w-full p-3.5 rounded-xl border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white placeholder:text-black/45 dark:placeholder:text-white/45 font-medium focus:outline-none focus:ring-2 focus:ring-[#FFC107]"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor="prep-time" className="block text-xs font-bold text-black dark:text-white mb-1">
                Prep (min)
              </label>
              <input
                id="prep-time"
                type="number"
                min="0"
                value={prepTime}
                onChange={(e) => setPrepTime(e.target.value)}
                className="w-full min-h-[48px] px-3 rounded-xl border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white font-semibold"
              />
            </div>
            <div>
              <label htmlFor="cook-time" className="block text-xs font-bold text-black dark:text-white mb-1">
                Cook (min)
              </label>
              <input
                id="cook-time"
                type="number"
                min="0"
                value={cookTime}
                onChange={(e) => setCookTime(e.target.value)}
                className="w-full min-h-[48px] px-3 rounded-xl border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white font-semibold"
              />
            </div>
            <div>
              <label htmlFor="servings" className="block text-xs font-bold text-black dark:text-white mb-1">
                Servings
              </label>
              <input
                id="servings"
                type="number"
                min="1"
                max="24"
                value={servings}
                onChange={(e) => setServings(e.target.value)}
                className="w-full min-h-[48px] px-3 rounded-xl border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white font-semibold"
              />
            </div>
          </div>
        </div>

        {/* Ingredients */}
        <div className="rounded-3xl border-2 border-black dark:border-white p-5 sm:p-6 bg-white dark:bg-black shadow-[4px_4px_0px_#000000] dark:shadow-[4px_4px_0px_#FFC107] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-black dark:text-white">Ingredients *</h2>
            <button
              type="button"
              onClick={addIngredientRow}
              className="inline-flex items-center gap-1 min-h-[44px] px-3.5 rounded-full border-2 border-black bg-[#FFC107] text-black text-sm font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4" strokeWidth={2.5} />
              <span>Add</span>
            </button>
          </div>

          {ingredients.map((ing, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-2 items-center">
              <input
                type="text"
                placeholder="Ingredient"
                value={ing.name}
                onChange={(e) => updateIngredient(idx, 'name', e.target.value)}
                className="col-span-12 sm:col-span-5 min-h-[46px] px-3 rounded-xl border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white placeholder:text-black/45 dark:placeholder:text-white/45 text-sm font-medium"
              />
              <input
                type="number"
                step="any"
                min="0"
                placeholder="Qty"
                value={ing.amount}
                onChange={(e) => updateIngredient(idx, 'amount', e.target.value)}
                className="col-span-5 sm:col-span-3 min-h-[46px] px-3 rounded-xl border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white text-sm font-medium"
              />
              <input
                type="text"
                placeholder="Unit"
                value={ing.unit}
                onChange={(e) => updateIngredient(idx, 'unit', e.target.value)}
                className="col-span-5 sm:col-span-3 min-h-[46px] px-3 rounded-xl border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white placeholder:text-black/45 dark:placeholder:text-white/45 text-sm font-medium"
              />
              <button
                type="button"
                onClick={() => removeIngredientRow(idx)}
                aria-label="Remove ingredient"
                className="col-span-2 sm:col-span-1 h-11 rounded-xl border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-[#FFC107] dark:hover:text-black transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" strokeWidth={2.2} />
              </button>
            </div>
          ))}
        </div>

        {/* Steps */}
        <div className="rounded-3xl border-2 border-black dark:border-white p-5 sm:p-6 bg-white dark:bg-black shadow-[4px_4px_0px_#000000] dark:shadow-[4px_4px_0px_#FFC107] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-black dark:text-white">Steps *</h2>
            <button
              type="button"
              onClick={addStepRow}
              className="inline-flex items-center gap-1 min-h-[44px] px-3.5 rounded-full border-2 border-black bg-[#FFC107] text-black text-sm font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4" strokeWidth={2.5} />
              <span>Add</span>
            </button>
          </div>

          {steps.map((step, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <span className="shrink-0 w-9 h-11 rounded-xl bg-black dark:bg-[#FFC107] text-[#FFC107] dark:text-black font-bold flex items-center justify-center text-sm">
                {idx + 1}
              </span>
              <textarea
                rows={2}
                placeholder={`Step ${idx + 1}...`}
                value={step}
                onChange={(e) => updateStep(idx, e.target.value)}
                className="flex-1 p-3 rounded-xl border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white placeholder:text-black/45 dark:placeholder:text-white/45 text-sm sm:text-base font-medium"
              />
              <button
                type="button"
                onClick={() => removeStepRow(idx)}
                aria-label={`Remove step ${idx + 1}`}
                className="shrink-0 w-11 h-11 rounded-xl border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-[#FFC107] dark:hover:text-black transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" strokeWidth={2.2} />
              </button>
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="btn-pill-shadow w-full text-base sm:text-lg cursor-pointer"
        >
          Save Family Dish
        </button>
      </form>
    </main>
  );
}

