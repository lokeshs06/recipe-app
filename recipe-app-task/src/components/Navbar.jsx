import { Link, useLocation } from 'react-router-dom';
import { UtensilsCrossed, Heart } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Favorites', path: '/favorites' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-orange-100 p-2 rounded-lg group-hover:bg-orange-200 transition-colors">
                <UtensilsCrossed className="w-6 h-6 text-primary" />
              </div>
              <span className="font-bold text-xl text-gray-800 tracking-tight">
                Recipe<span className="text-primary">Hub</span>
              </span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-4 sm:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === link.path
                    ? 'text-primary'
                    : 'text-gray-600'
                }`}
              >
                {link.name === 'Favorites' ? (
                  <span className="flex items-center gap-1">
                    <Heart className="w-4 h-4" /> {link.name}
                  </span>
                ) : (
                  link.name
                )}
                {location.pathname === link.path && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full" />
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
