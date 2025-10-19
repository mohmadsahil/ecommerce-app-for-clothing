import { useState } from 'react';
import { Filter, X, ChevronDown } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { mockProducts, categories } from '../data/mockData';
import { useGetAllProducts } from '../hooks/useProductsService';

export default function Products() {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('recommended');
   const { data } = useGetAllProducts({});

  const filteredProducts = mockProducts;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Products</h1>
          <p className="text-gray-600 mt-1">{filteredProducts.length} items found</p>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 border-2 border-gray-200 rounded-lg hover:border-gray-300 transition-colors lg:hidden"
          >
            <Filter className="w-4 h-4" />
            <span className="font-semibold">Filters</span>
          </button>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-white border-2 border-gray-200 rounded-lg px-4 py-2 pr-10 font-semibold text-gray-900 hover:border-gray-300 transition-colors cursor-pointer outline-none"
            >
              <option value="recommended">Recommended</option>
              <option value="popularity">Popularity</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">What's New</option>
              <option value="discount">Better Discount</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        <aside className={`
          ${showFilters ? 'block' : 'hidden lg:block'}
          fixed lg:static inset-0 z-40 lg:z-0 bg-white lg:w-64 overflow-y-auto
        `}>
          <div className="lg:sticky lg:top-20 p-4 lg:p-0">
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <h2 className="text-xl font-bold text-gray-900">Filters</h2>
              <button
                onClick={() => setShowFilters(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-gray-900 mb-3">CATEGORIES</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      value="all"
                      checked={selectedCategory === 'all'}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-4 h-4 text-rose-600"
                    />
                    <span className="text-gray-700">All Products</span>
                  </label>
                  <div className="ml-6 space-y-2">
                    {categories.map((category) => (
                      <label key={category.id} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="category"
                          value={category.id}
                          checked={selectedCategory === category.id}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="w-4 h-4 text-rose-600"
                        />
                        <span className="text-gray-700 text-sm">{category.name}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-bold text-gray-900 mb-3">PRICE</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      value="all"
                      checked={priceRange === 'all'}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="w-4 h-4 text-rose-600"
                    />
                    <span className="text-gray-700 text-sm">All Prices</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      value="0-500"
                      checked={priceRange === '0-500'}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="w-4 h-4 text-rose-600"
                    />
                    <span className="text-gray-700 text-sm">Under ₹500</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      value="500-1000"
                      checked={priceRange === '500-1000'}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="w-4 h-4 text-rose-600"
                    />
                    <span className="text-gray-700 text-sm">₹500 - ₹1000</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      value="1000-2000"
                      checked={priceRange === '1000-2000'}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="w-4 h-4 text-rose-600"
                    />
                    <span className="text-gray-700 text-sm">₹1000 - ₹2000</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      value="2000+"
                      checked={priceRange === '2000+'}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="w-4 h-4 text-rose-600"
                    />
                    <span className="text-gray-700 text-sm">Above ₹2000</span>
                  </label>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-bold text-gray-900 mb-3">DISCOUNT</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 text-rose-600 rounded" />
                    <span className="text-gray-700 text-sm">50% or more</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 text-rose-600 rounded" />
                    <span className="text-gray-700 text-sm">40% or more</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 text-rose-600 rounded" />
                    <span className="text-gray-700 text-sm">30% or more</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 text-rose-600 rounded" />
                    <span className="text-gray-700 text-sm">20% or more</span>
                  </label>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-bold text-gray-900 mb-3">RATING</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 text-rose-600 rounded" />
                    <span className="text-gray-700 text-sm">4★ & above</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 text-rose-600 rounded" />
                    <span className="text-gray-700 text-sm">3★ & above</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {showFilters && (
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setShowFilters(false)}
          />
        )}

        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))} */}
          </div>
        </div>
      </div>
    </div>
  );
}
