import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRecipeById } from '../api';
import { useFavorites } from '../hooks/useFavorites';
import { ArrowLeft, Heart, PlayCircle, Clock, Users, Flame } from 'lucide-react';

const RecipeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      const data = await getRecipeById(id);
      setRecipe(data);
      setLoading(false);
    };
    fetchRecipe();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[80vh] flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-800">Recipe not found!</h2>
        <button 
          onClick={() => navigate('/')}
          className="mt-4 px-6 py-2 bg-primary text-white rounded-full hover:bg-primary-hover transition-colors"
        >
          Go Back Home
        </button>
      </div>
    );
  }

  const favorited = isFavorite(recipe.idMeal);

  // Extract ingredients and measures
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== '') {
      ingredients.push({ ingredient, measure });
    }
  }

  // Extract YouTube ID
  let youtubeId = '';
  if (recipe.strYoutube) {
    const urlParams = new URLSearchParams(new URL(recipe.strYoutube).search);
    youtubeId = urlParams.get('v');
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-500 hover:text-primary mb-6 transition-colors group"
      >
        <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to recipes
      </button>

      <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-orange-50">
        <div className="relative h-64 sm:h-80 md:h-[400px]">
          <img 
            src={recipe.strMealThumb} 
            alt={recipe.strMeal} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
          
          <button
            onClick={() => toggleFavorite(recipe)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 transition-all text-white shadow-lg"
          >
            <Heart className={`w-6 h-6 ${favorited ? 'fill-red-500 text-red-500' : ''}`} />
          </button>

          <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full">
            <div className="flex gap-2 mb-3">
              {recipe.strCategory && (
                <span className="px-3 py-1 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-full">
                  {recipe.strCategory}
                </span>
              )}
              {recipe.strArea && (
                <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider rounded-full">
                  {recipe.strArea}
                </span>
              )}
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-2 leading-tight">
              {recipe.strMeal}
            </h1>
          </div>
        </div>

        <div className="p-6 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Ingredients Column */}
            <div className="md:col-span-1">
              <div className="bg-orange-50/50 rounded-2xl p-6 border border-orange-100 h-full">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Flame className="w-5 h-5 text-primary" />
                  Ingredients
                </h3>
                <ul className="space-y-4">
                  {ingredients.map((item, index) => (
                    <li key={index} className="flex justify-between items-center border-b border-orange-200/50 pb-2 last:border-0">
                      <span className="text-gray-800 font-medium">{item.ingredient}</span>
                      <span className="text-gray-500 text-sm text-right ml-4">{item.measure}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Instructions Column */}
            <div className="md:col-span-2 space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <UtensilsCrossed className="w-6 h-6 text-primary" />
                  Instructions
                </h3>
                <div className="prose prose-orange max-w-none text-gray-600 space-y-4 leading-relaxed">
                  {recipe.strInstructions.split('\n').filter(p => p.trim() !== '').map((paragraph, idx) => (
                    <p key={idx} className="flex gap-4">
                      <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 text-primary font-bold text-sm">
                        {idx + 1}
                      </span>
                      <span className="pt-1">{paragraph}</span>
                    </p>
                  ))}
                </div>
              </div>

              {youtubeId && (
                <div className="mt-12">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <PlayCircle className="w-6 h-6 text-red-500" />
                    Video Tutorial
                  </h3>
                  <div className="aspect-video rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed/${youtubeId}`}
                      title="YouTube video player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Need to import UtensilsCrossed here since it's used
import { UtensilsCrossed } from 'lucide-react';

export default RecipeDetails;
