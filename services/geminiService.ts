
import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recipeSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      recipeName: {
        type: Type.STRING,
        description: 'The name of the recipe.',
      },
      ingredients: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING,
        },
        description: 'A list of all ingredients required for the recipe, including quantities.',
      },
      instructions: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING,
        },
        description: 'Step-by-step instructions to prepare the dish.',
      },
    },
    required: ['recipeName', 'ingredients', 'instructions'],
  },
};

export const getRecipesFromIngredients = async (
  ingredients: string[],
  diet: string
): Promise<Recipe[]> => {
  const ingredientsString = ingredients.join(', ');
  const dietPreference = diet === 'none' ? 'any' : diet;

  const prompt = `You are a master chef. Based on the following ingredients: ${ingredientsString} and the dietary preference '${dietPreference}', provide 3 creative and delicious recipe ideas. Your response MUST be a JSON array of objects. Do not include any text, markdown, or explanations outside of the JSON array. Each object should strictly follow this structure: { "recipeName": string, "ingredients": string[], "instructions": string[] }.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: recipeSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    const recipes: Recipe[] = JSON.parse(jsonText);
    return recipes;

  } catch (error) {
    console.error("Error generating recipes:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to get recipes from Gemini: ${error.message}`);
    }
    throw new Error("An unknown error occurred while fetching recipes.");
  }
};
