import { useFavorites } from '../hooks/useFavorites';
import RecipeCard from '../components/RecipeCard';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Favorites = () => {
  const { favorites } = useFavorites();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-10 border-b border-orange-100 pb-6">
        <div className="p-3 bg-red-50 rounded-xl">
          <Heart className="w-8 h-8 text-red-500 fill-red-500" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Your Favorites</h1>
          <p className="text-gray-500 mt-1">Recipes you've saved for later</p>
        </div>
      </div>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favorites.map((recipe) => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-orange-50 mt-10">
          <div className="w-20 h-20 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-6">
            <Heart className="w-10 h-10 text-gray-300" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-3">No favorites yet!</h3>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            You haven't saved any recipes to your favorites. Start exploring and save the ones you love!
          </p>
          <Link 
            to="/" 
            className="inline-flex items-center px-6 py-3 bg-primary text-white font-medium rounded-full hover:bg-primary-hover transition-colors shadow-sm hover:shadow-md"
          >
            Explore Recipes
          </Link>
        </div>
      )}
    </div>
  );
};

export default Favorites;
