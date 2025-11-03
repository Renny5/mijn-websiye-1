
import React, { useState } from 'react';
import { CloseIcon, PlusIcon } from './icons';

interface IngredientInputProps {
  ingredients: string[];
  onAdd: (ingredient: string) => void;
  onRemove: (index: number) => void;
}

const IngredientInput: React.FC<IngredientInputProps> = ({ ingredients, onAdd, onRemove }) => {
  const [currentIngredient, setCurrentIngredient] = useState('');

  const handleAdd = () => {
    if (currentIngredient.trim()) {
      onAdd(currentIngredient.trim());
      setCurrentIngredient('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="w-full">
      <label htmlFor="ingredient-input" className="block text-sm font-medium text-gray-700 mb-1">
        Your Ingredients
      </label>
      <div className="flex items-center gap-2">
        <input
          id="ingredient-input"
          type="text"
          value={currentIngredient}
          onChange={(e) => setCurrentIngredient(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g., chicken breast, tomatoes"
          className="flex-grow p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-shadow"
          aria-label="Add an ingredient"
        />
        <button
          onClick={handleAdd}
          className="flex-shrink-0 bg-orange-500 text-white p-3 rounded-lg shadow-sm hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors disabled:opacity-50"
          disabled={!currentIngredient.trim()}
          aria-label="Add ingredient"
        >
          <PlusIcon className="w-6 h-6" />
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {ingredients.map((ingredient, index) => (
          <div
            key={index}
            className="flex items-center bg-orange-100 text-orange-800 text-sm font-medium px-3 py-1.5 rounded-full animate-fade-in"
          >
            <span>{ingredient}</span>
            <button
              onClick={() => onRemove(index)}
              className="ml-2 -mr-1 p-0.5 rounded-full hover:bg-orange-200 focus:outline-none focus:bg-orange-300"
              aria-label={`Remove ${ingredient}`}
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IngredientInput;
