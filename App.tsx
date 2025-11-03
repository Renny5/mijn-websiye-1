
import React, { useState, useCallback } from 'react';
import { Recipe } from './types';
import { getRecipesFromIngredients } from './services/geminiService';
import IngredientInput from './components/IngredientInput';
import DietarySelect from './components/DietarySelect';
import RecipeCard from './components/RecipeCard';
import Loader from './components/Loader';
import { ChefHatIcon } from './components/icons';

const App: React.FC = () => {
  const [ingredients, setIngredients] = useState<string[]>(['Tomatoes', 'Basil', 'Garlic']);
  const [dietaryPreference, setDietaryPreference] = useState<string>('none');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddIngredient = (ingredient: string) => {
    if (!ingredients.includes(ingredient)) {
      setIngredients([...ingredients, ingredient]);
    }
  };

  const handleRemoveIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const handleGetRecipes = useCallback(async () => {
    if (ingredients.length === 0) {
      setError('Please add at least one ingredient.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setRecipes([]);

    try {
      const result = await getRecipesFromIngredients(ingredients, dietaryPreference);
      setRecipes(result);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [ingredients, dietaryPreference]);

  return (
    <div className="min-h-screen bg-orange-50/50 text-gray-800">
      <main className="container mx-auto px-4 py-8 md:py-16">
        <header className="text-center mb-12">
          <div className="flex justify-center items-center gap-4 mb-4">
            <ChefHatIcon className="w-12 h-12 text-orange-500"/>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800">Recipe Guru</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Turn your pantry items into culinary masterpieces. Tell us what you have, and we'll inspire you.
          </p>
        </header>

        <div className="max-w-2xl mx-auto bg-white/60 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-gray-200/50">
          <div className="space-y-6">
            <IngredientInput
              ingredients={ingredients}
              onAdd={handleAddIngredient}
              onRemove={handleRemoveIngredient}
            />
            <DietarySelect value={dietaryPreference} onChange={setDietaryPreference} />
            <button
              onClick={handleGetRecipes}
              disabled={isLoading || ingredients.length === 0}
              className="w-full bg-orange-500 text-white font-bold py-4 px-6 rounded-lg text-lg shadow-md hover:bg-orange-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-orange-300"
            >
              {isLoading ? 'Finding Recipes...' : 'Find Recipes'}
            </button>
          </div>
        </div>
        
        <div className="mt-16">
          {isLoading && (
            <div className="flex justify-center">
                <Loader />
            </div>
          )}
          {error && (
            <div className="text-center bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg max-w-2xl mx-auto" role="alert">
              <strong className="font-bold">Oops! </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}
          {!isLoading && recipes.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {recipes.map((recipe, index) => (
                <RecipeCard key={index} recipe={recipe} index={index}/>
              ))}
            </div>
          )}
           {!isLoading && !error && recipes.length === 0 && ingredients.length > 0 && (
             <div className="text-center text-gray-500 pt-8">
               <p>Your recipe suggestions will appear here.</p>
             </div>
           )}
        </div>
      </main>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
