import { useState, useEffect } from 'react';
import SearchFilter from '../components/SearchFilter';
import RecipeCard from '../components/RecipeCard';
import { searchRecipes, getRecipesByCategory, getRecipesByIngredient } from '../api';
import { Loader2 } from 'lucide-react';

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ category: '', ingredient: '' });

  useEffect(() => {
    const fetchInitialRecipes = async () => {
      setLoading(true);
      // Fetch some default recipes (search with empty query often returns a default list)
      const data = await searchRecipes('');
      setRecipes(data || []);
      setLoading(false);
    };
    fetchInitialRecipes();
  }, []);

  useEffect(() => {
    const fetchFilteredRecipes = async () => {
      setLoading(true);
      let data = [];

      if (searchQuery) {
        data = await searchRecipes(searchQuery);
        // Client-side filtering if search query exists AND filters are applied
        if (data && filters.category) {
          data = data.filter(recipe => recipe.strCategory === filters.category);
        }
        // Client-side ingredient filtering from search results is hard because strIngredient1..20
        // We'll skip strict ingredient filtering if search query is active, or do a basic check
        if (data && filters.ingredient) {
            data = data.filter(recipe => {
                let hasIng = false;
                for(let i=1; i<=20; i++) {
                    if (recipe[`strIngredient${i}`] === filters.ingredient) {
                        hasIng = true; break;
                    }
                }
                return hasIng;
            });
        }
      } else if (filters.ingredient) {
        // If no search but ingredient filter
        data = await getRecipesByIngredient(filters.ingredient);
      } else if (filters.category) {
        // If no search but category filter
        data = await getRecipesByCategory(filters.category);
      } else {
        // No search and no filters
        data = await searchRecipes('');
      }

      setRecipes(data || []);
      setLoading(false);
    };

    // Only re-run if it's not the initial mount to avoid double fetching
    // We'll rely on a small debounce or just run it
    const timer = setTimeout(() => {
        // We check if we have any query or filter, else it was handled by initial load
        if (searchQuery !== '' || filters.category !== '' || filters.ingredient !== '') {
            fetchFilteredRecipes();
        } else {
            // if everything is cleared, fetch defaults
            fetchFilteredRecipes();
        }
    }, 300); // 300ms debounce

    return () => clearTimeout(timer);
  }, [searchQuery, filters]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
          Discover Delicious <span className="text-primary">Recipes</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Explore thousands of recipes from around the world. Search by name, or filter by your favorite ingredients and categories.
        </p>
      </div>

      <SearchFilter onSearch={handleSearch} onFilterChange={handleFilterChange} />

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
        </div>
      ) : recipes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-orange-50">
          <div className="text-6xl mb-4">🍽️</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">No recipes found</h3>
          <p className="text-gray-500">Try adjusting your search or filters to find what you're looking for.</p>
        </div>
      )}
    </div>
  );
};

export default Home;
