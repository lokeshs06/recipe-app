import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getCategories, getIngredients } from '../api';

const SearchFilter = ({ onSearch, onFilterChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categories, setCategories] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedIngredient, setSelectedIngredient] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const fetchFilters = async () => {
      const cats = await getCategories();
      const ings = await getIngredients();
      setCategories(cats);
      // Sort ingredients alphabetically and keep top 100 to avoid massive dropdown
      setIngredients(ings.sort((a, b) => a.strIngredient.localeCompare(b.strIngredient)).slice(0, 100));
    };
    fetchFilters();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  const handleClearFilters = () => {
    setSelectedCategory('');
    setSelectedIngredient('');
    onFilterChange({ category: '', ingredient: '' });
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-8 bg-white p-4 rounded-2xl shadow-sm border border-orange-100">
      <form onSubmit={handleSearchSubmit} className="relative flex items-center w-full">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-12 pr-4 py-4 bg-gray-50 border-transparent rounded-xl text-gray-900 placeholder-gray-500 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-lg"
          placeholder="Search for recipes (e.g. Chicken, Pasta)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          type="button"
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className={`absolute right-3 p-2 rounded-lg transition-colors ${
            isFilterOpen || selectedCategory || selectedIngredient 
              ? 'bg-primary text-white' 
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
          }`}
        >
          <SlidersHorizontal className="h-5 w-5" />
        </button>
      </form>

      {/* Expandable Filter Section */}
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isFilterOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
        <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              className="w-full bg-gray-50 border border-gray-200 text-gray-700 py-2.5 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                onFilterChange({ category: e.target.value, ingredient: selectedIngredient });
              }}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.idCategory} value={cat.strCategory}>
                  {cat.strCategory}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Main Ingredient</label>
            <select
              className="w-full bg-gray-50 border border-gray-200 text-gray-700 py-2.5 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              value={selectedIngredient}
              onChange={(e) => {
                setSelectedIngredient(e.target.value);
                onFilterChange({ category: selectedCategory, ingredient: e.target.value });
              }}
            >
              <option value="">Any Ingredient</option>
              {ingredients.map((ing) => (
                <option key={ing.idIngredient} value={ing.strIngredient}>
                  {ing.strIngredient}
                </option>
              ))}
            </select>
          </div>

          {(selectedCategory || selectedIngredient) && (
             <div className="flex items-end">
               <button
                 type="button"
                 onClick={handleClearFilters}
                 className="flex items-center gap-1 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors"
               >
                 <X className="w-4 h-4" /> Clear
               </button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
