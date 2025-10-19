import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Star,
  Truck,
  RefreshCw,
  Shield,
  ChevronRight,
} from "lucide-react";
import { mockProducts } from "../data/mockData";

export default function ProductDetail() {
  const { id } = useParams();
  console.log("id",id)
  const product: any = mockProducts.find((p) => p.id === id);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Product not found
        </h1>
        <Link
          to="/products"
          className="text-rose-600 hover:text-rose-700 font-semibold"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  // Parse JSON fields safely
  const features = (product.features || "[]");
  const sizes = (product.sizes || "[]");
  const colors = (product.colors || "[]");

  const relatedProducts = mockProducts
    .filter(
      (p: any) => p.category.id === product.category.id && p.id !== product.id
    )
    .slice(0, 4);


  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <Link to="/" className="hover:text-gray-900">
          Home
        </Link>
        <ChevronRight className="w-4 h-4" />
        <Link to="/products" className="hover:text-gray-900">
          Products
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900">{product.name}</span>
      </div>

      {/* Main layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={product.images[selectedImage]}
              alt={product.images[selectedImage]?.alt_text || product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((image: any, index: any) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 ${
                  selectedImage === index
                    ? "border-rose-600"
                    : "border-transparent"
                }`}
              >
                <img
                  src={image.image_url}
                  alt={image.alt_text}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {product.brand}
            </h2>
            <p className="text-xl text-gray-600">{product.name}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center gap-1 bg-green-50 px-3 py-1 rounded">
              <span className="text-sm font-semibold text-green-700">
                {product.rating}
              </span>
              <Star className="w-4 h-4 fill-green-600 text-green-600" />
            </div>
            <span className="text-gray-600 text-sm">|</span>
            <span className="text-gray-600 text-sm">
              {product?.reviewCount} Ratings
            </span>
          </div>

          {/* Price */}
          <div className="border-t border-b border-gray-200 py-6 mb-6">
            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-3xl font-bold text-gray-900">
                ₹{product.price}
              </span>
              <span className="text-xl text-gray-400 line-through">
                ₹{product.originalPrice}
              </span>
              <span className="text-rose-600 text-lg font-semibold">
                ({product.discount}% OFF)
              </span>
            </div>
            <p className="text-green-600 text-sm font-semibold">
              inclusive of all taxes
            </p>
          </div>

          {/* Sizes */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-900">SELECT SIZE</h3>
              <button className="text-rose-600 text-sm font-semibold hover:text-rose-700">
                SIZE CHART
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {sizes.map((size: string) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-16 h-12 rounded-full border-2 font-semibold transition-colors ${
                    selectedSize === size
                      ? "border-rose-600 bg-rose-50 text-rose-600"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 mb-8">
            <button className="flex-1 bg-rose-600 text-white py-4 rounded-lg font-semibold hover:bg-rose-700 transition-colors flex items-center justify-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              ADD TO BAG
            </button>
            <button className="w-14 h-14 border-2 border-gray-200 rounded-lg hover:border-gray-300 transition-colors flex items-center justify-center">
              <Heart className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          {/* Services */}
          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-3">
              <Truck className="w-5 h-5 text-gray-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-gray-900">Free Delivery</h4>
                <p className="text-sm text-gray-600">On orders above ₹999</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RefreshCw className="w-5 h-5 text-gray-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-gray-900">Easy Returns</h4>
                <p className="text-sm text-gray-600">14 days return policy</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-gray-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-gray-900">100% Authentic</h4>
                <p className="text-sm text-gray-600">
                  All products are genuine
                </p>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="font-bold text-gray-900 mb-3">PRODUCT DETAILS</h3>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <ul className="space-y-2">
              {features.map((feature: string, index: number) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-gray-600"
                >
                  <span className="text-rose-600 mt-1">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Similar Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="group">
                <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden mb-3">
                  <img
                    src={p.images[0]?.image_url}
                    alt={p.images[0]?.alt_text || p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-semibold text-gray-900">{p.brand}</h3>
                <p className="text-gray-600 text-sm mb-1">{p.name}</p>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-900">₹{p.price}</span>
                  <span className="text-gray-400 text-sm line-through">
                    ₹{p.originalPrice}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
