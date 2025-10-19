import React from "react";
import { Link } from "react-router-dom";
import { Heart, Star, ShoppingCart } from "lucide-react";

interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  description: string;
  features: string;
  price: number;
  originalPrice: number;
  discount: number;
  brand: string;
  sizes: string;
  colors: string;
  rating: number;
  reviewCount: number;
  stock: number;
  status: string;
  images: {
    id: string;
    image_url: string;
    alt_text: string;
  }[];
  category: {
    id: string;
    name: string;
  };
  subcategory: {
    id: string;
    name: string;
  };
}

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }:any) => {
  console.log("product",product)
  return (
    <div className="group relative bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Product Image */}
      <Link to={`/product/${product.id}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          <img
            src={product.images[0]?.image_url}
            alt={product.images[0]?.alt_text || product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.discount > 0 && (
            <div className="absolute top-2 left-2 bg-rose-600 text-white text-xs font-semibold px-2 py-1 rounded">
              {product.discount}% OFF
            </div>
          )}
        </div>
      </Link>

      {/* Wishlist (heart) button */}
      <button className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors">
        <Heart className="w-4 h-4 text-gray-600" />
      </button>

      {/* Product Info */}
      <div className="p-3">
        <Link to={`/product/${product.id}`}>
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-semibold text-gray-900 text-sm line-clamp-1">
              {product.brand}
            </h3>
            <div className="flex items-center gap-1 bg-green-50 px-2 py-0.5 rounded">
              <span className="text-xs font-semibold text-green-700">
                {product.rating}
              </span>
              <Star className="w-3 h-3 fill-green-600 text-green-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-2 line-clamp-1">
            {product.name}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-gray-900 font-bold text-lg">
              ₹{product.price}
            </span>
            <span className="text-gray-400 text-sm line-through">
              ₹{product.originalPrice}
            </span>
            <span className="text-rose-600 text-sm font-semibold">
              ({product.discount}% OFF)
            </span>
          </div>
        </Link>

        {/* Add to Cart Button */}
        <button
          onClick={() => onAddToCart && onAddToCart(product)}
          className="mt-3 w-full flex items-center justify-center gap-2 bg-rose-600 text-white py-2 rounded-lg font-semibold hover:bg-rose-700 transition-colors"
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
