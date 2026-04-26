import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useFavorites } from '../hooks/useFavorites';

const RecipeCard = ({ recipe }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(recipe.idMeal);

  const handleFavoriteClick = (e) => {
    e.preventDefault(); // Prevent navigating to the recipe details when clicking the heart
    toggleFavorite(recipe);
  };

  return (
    <Link to={`/recipe/${recipe.idMeal}`} className="group block h-full">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-orange-50 hover:border-orange-200 flex flex-col h-full transform hover:-translate-y-1">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <button
            onClick={handleFavoriteClick}
            className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all duration-300 shadow-sm hover:scale-110 ${
              favorited 
                ? 'bg-red-50 text-red-500' 
                : 'bg-white/70 text-gray-500 hover:bg-white hover:text-red-400'
            }`}
            aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart className={`w-5 h-5 ${favorited ? 'fill-current' : ''}`} />
          </button>
        </div>
        
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="font-bold text-lg text-gray-800 line-clamp-2 mb-2 group-hover:text-primary transition-colors">
            {recipe.strMeal}
          </h3>
          
          <div className="mt-auto pt-4 flex items-center justify-between text-sm text-gray-500">
            {recipe.strCategory && (
              <span className="px-3 py-1 bg-orange-50 text-primary rounded-full font-medium">
                {recipe.strCategory}
              </span>
            )}
            {recipe.strArea && (
              <span className="flex items-center text-gray-400">
                {recipe.strArea}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default RecipeCard;
