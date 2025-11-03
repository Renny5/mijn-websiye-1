
import React from 'react';
import { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
  index: number;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, index }) => {
  return (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-1 transition-all duration-300 w-full animate-fade-in" 
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-3">{recipe.recipeName}</h3>
        
        <div className="mb-4">
          <h4 className="text-lg font-semibold text-orange-600 mb-2">Ingredients</h4>
          <ul className="list-disc list-inside space-y-1 text-gray-600">
            {recipe.ingredients.map((ingredient, i) => (
              <li key={i}>{ingredient}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-orange-600 mb-2">Instructions</h4>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            {recipe.instructions.map((instruction, i) => (
              <li key={i}>{instruction}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
