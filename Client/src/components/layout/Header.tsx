import { ShoppingBag, Heart, User, Search, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <ShoppingBag className="w-8 h-8 text-rose-600" />
              <span className="text-2xl font-bold text-gray-900">StyleHub</span>
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              <Link to="/products?category=men" className="text-sm font-semibold text-gray-700 hover:text-rose-600 transition-colors">
                MEN
              </Link>
              <Link to="/products?category=women" className="text-sm font-semibold text-gray-700 hover:text-rose-600 transition-colors">
                WOMEN
              </Link>
              <Link to="/products?category=kids" className="text-sm font-semibold text-gray-700 hover:text-rose-600 transition-colors">
                KIDS
              </Link>
              <Link to="/products" className="text-sm font-semibold text-gray-700 hover:text-rose-600 transition-colors">
                ALL PRODUCTS
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center bg-gray-100 rounded-md px-4 py-2 w-80">
              <Search className="w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search for products, brands and more"
                className="bg-transparent border-none outline-none ml-2 w-full text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="hidden md:flex items-center gap-2 text-gray-700 hover:text-rose-600 transition-colors">
              <User className="w-5 h-5" />
              <span className="text-sm font-semibold">Profile</span>
            </button>

            <Link to="/wishlist" className="flex items-center gap-2 text-gray-700 hover:text-rose-600 transition-colors">
              <Heart className="w-5 h-5" />
              <span className="hidden md:inline text-sm font-semibold">Wishlist</span>
              <span className="absolute -mt-6 ml-3 bg-rose-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </Link>

            <Link to="/cart" className="flex items-center gap-2 text-gray-700 hover:text-rose-600 transition-colors">
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden md:inline text-sm font-semibold">Bag</span>
              <span className="absolute -mt-6 ml-3 bg-rose-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                2
              </span>
            </Link>

            <button className="md:hidden text-gray-700">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="md:hidden pb-3">
          <div className="flex items-center bg-gray-100 rounded-md px-4 py-2">
            <Search className="w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search for products"
              className="bg-transparent border-none outline-none ml-2 w-full text-sm"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
