import { ChevronRight, TrendingUp, Sparkles, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "../components/product/ProductCard";
import { mockProducts } from "../data/mockData";
import { useGetAllProducts } from "../hooks/useProductsService";

export default function Home() {
  // const featuredProducts = mockProducts.slice(0, 4);
  // const trendingProducts = mockProducts.slice(4, 8);
  const { data } = useGetAllProducts({filter:"topRated"});
  const productData:any = data?.data?.Data;
  // console.log("productData",productData)

  return (
    <div>
      <section className="relative h-[500px] bg-gradient-to-br from-rose-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
              <Sparkles className="w-4 h-4 text-rose-600" />
              <span className="text-sm font-semibold text-gray-900">
                New Season Arrivals
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Discover Your Style
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Explore the latest trends in fashion with up to 70% off on select
              items
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/products"
                className="bg-rose-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-rose-700 transition-colors inline-flex items-center gap-2"
              >
                Shop Now
                <ChevronRight className="w-5 h-5" />
              </Link>
              <Link
                to="/products?category=men"
                className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors border-2 border-gray-200"
              >
                Explore Collections
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/products?category=men"
            className="group relative h-64 rounded-xl overflow-hidden"
          >
            <img
              src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Men's Fashion"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <div>
                <h3 className="text-white text-2xl font-bold mb-1">
                  Men's Fashion
                </h3>
                <p className="text-gray-200 text-sm">Trending Styles</p>
              </div>
            </div>
          </Link>

          <Link
            to="/products?category=women"
            className="group relative h-64 rounded-xl overflow-hidden"
          >
            <img
              src="https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Women's Fashion"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <div>
                <h3 className="text-white text-2xl font-bold mb-1">
                  Women's Fashion
                </h3>
                <p className="text-gray-200 text-sm">New Arrivals</p>
              </div>
            </div>
          </Link>

          <Link
            to="/products?category=kids"
            className="group relative h-64 rounded-xl overflow-hidden"
          >
            <img
              src="https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Kids Fashion"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <div>
                <h3 className="text-white text-2xl font-bold mb-1">
                  Kids Fashion
                </h3>
                <p className="text-gray-200 text-sm">Playful Styles</p>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section className="bg-gradient-to-r from-amber-50 to-orange-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Tag className="w-8 h-8 text-rose-600" />
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  Deals of the Day
                </h2>
                <p className="text-gray-600 mt-1">
                  Limited time offers, grab them fast!
                </p>
              </div>
            </div>
            <Link
              to="/products"
              className="text-rose-600 font-semibold hover:text-rose-700 flex items-center gap-1"
            >
              View All
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productData?.map((product:any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-rose-600" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Trending Now</h2>
              <p className="text-gray-600 mt-1">Most popular items this week</p>
            </div>
          </div>
          <Link
            to="/products"
            className="text-rose-600 font-semibold hover:text-rose-700 flex items-center gap-1"
          >
            View All
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productData?.map((product:any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Join Our Style Community</h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Subscribe to get special offers, free giveaways, and
            once-in-a-lifetime deals
          </p>
          <div className="flex gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg text-gray-900 outline-none"
            />
            <button className="bg-rose-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-rose-700 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
