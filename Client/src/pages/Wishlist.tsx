import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockProducts } from '../data/mockData';

export default function Wishlist() {
  const wishlistItems = [
    mockProducts[2],
    mockProducts[4],
    mockProducts[6]
  ];

  if (wishlistItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <Heart className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your wishlist is empty</h1>
          <p className="text-gray-600 mb-8">Save your favorite items here</p>
          <Link
            to="/products"
            className="inline-block bg-rose-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-rose-700 transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
          <p className="text-gray-600 mt-1">{wishlistItems.length} items saved</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlistItems.map((product) => (
          <div key={product.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden group hover:shadow-lg transition-shadow">
            <Link to={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {product.discount > 0 && (
                <div className="absolute top-2 left-2 bg-rose-600 text-white text-xs font-semibold px-2 py-1 rounded">
                  {product.discount}% OFF
                </div>
              )}
            </Link>

            <button className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors">
              <Trash2 className="w-4 h-4 text-gray-600" />
            </button>

            <div className="p-4">
              <Link to={`/product/${product.id}`}>
                <h3 className="font-bold text-gray-900 mb-1">{product.brand}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-1">{product.name}</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
                  <span className="text-sm text-gray-400 line-through">₹{product.originalPrice}</span>
                  <span className="text-rose-600 text-sm font-semibold">
                    ({product.discount}% OFF)
                  </span>
                </div>
              </Link>

              <button className="w-full bg-rose-600 text-white py-3 rounded-lg font-semibold hover:bg-rose-700 transition-colors flex items-center justify-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                Move to Bag
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-gradient-to-r from-rose-50 to-orange-50 rounded-xl p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Looking for more?</h2>
        <p className="text-gray-600 mb-6">
          Discover thousands of products across all categories
        </p>
        <Link
          to="/products"
          className="inline-block bg-rose-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-rose-700 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
