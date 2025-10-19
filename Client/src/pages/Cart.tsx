import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, Tag, ShoppingBag } from 'lucide-react';
import { mockProducts, mockCoupons } from '../data/mockData';

export default function Cart() {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState('');

  const cartItems = [
    { product: mockProducts[0], size: 'L', quantity: 1 },
    { product: mockProducts[1], size: 'M', quantity: 2 }
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = appliedCoupon
    ? mockCoupons.find((c) => c.code === appliedCoupon)?.discount || 0
    : 0;
  const deliveryFee = subtotal > 999 ? 0 : 99;
  const total = subtotal - discount + deliveryFee;

  const handleApplyCoupon = () => {
    const coupon = mockCoupons.find((c) => c.code === couponCode.toUpperCase());

    if (!coupon) {
      setCouponError('Invalid coupon code');
      return;
    }

    if (subtotal < coupon.minPurchase) {
      setCouponError(`Minimum purchase of ₹${coupon.minPurchase} required`);
      return;
    }

    setAppliedCoupon(coupon.code);
    setCouponError('');
    setCouponCode('');
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your bag is empty</h1>
          <p className="text-gray-600 mb-8">Add items to get started</p>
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Bag ({cartItems.length} items)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex gap-4">
                <Link to={`/product/${item.product.id}`} className="flex-shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-32 h-40 object-cover rounded-lg"
                  />
                </Link>

                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <Link to={`/product/${item.product.id}`}>
                        <h3 className="font-bold text-gray-900 hover:text-rose-600">
                          {item.product.brand}
                        </h3>
                      </Link>
                      <p className="text-gray-600 text-sm">{item.product.name}</p>
                    </div>
                    <button className="text-gray-400 hover:text-rose-600 transition-colors">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <span>Size: <span className="font-semibold">{item.size}</span></span>
                    <span className="text-gray-300">|</span>
                    <span>Qty: <span className="font-semibold">{item.quantity}</span></span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button className="w-8 h-8 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-gray-300 transition-colors">
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-semibold text-gray-900 w-8 text-center">
                        {item.quantity}
                      </span>
                      <button className="w-8 h-8 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-gray-300 transition-colors">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-bold text-gray-900">
                          ₹{item.product.price * item.quantity}
                        </span>
                        <span className="text-sm text-gray-400 line-through">
                          ₹{item.product.originalPrice * item.quantity}
                        </span>
                      </div>
                      <p className="text-green-600 text-sm font-semibold text-right">
                        {item.product.discount}% OFF
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-20">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Price Details</h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal ({cartItems.length} items)</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Delivery Fee</span>
                <span className={deliveryFee === 0 ? 'text-green-600 font-semibold' : ''}>
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-green-600 font-semibold">
                  <span>Coupon Discount ({appliedCoupon})</span>
                  <span>-₹{discount}</span>
                </div>
              )}
            </div>

            <div className="border-t border-gray-200 pt-4 mb-6">
              <div className="flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Tag className="w-5 h-5 text-gray-600" />
                <h3 className="font-semibold text-gray-900">Apply Coupon</h3>
              </div>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => {
                    setCouponCode(e.target.value.toUpperCase());
                    setCouponError('');
                  }}
                  placeholder="Enter coupon code"
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-rose-600 transition-colors"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="px-6 py-2 bg-rose-600 text-white rounded-lg font-semibold hover:bg-rose-700 transition-colors"
                >
                  Apply
                </button>
              </div>
              {couponError && (
                <p className="text-red-600 text-sm">{couponError}</p>
              )}
              {appliedCoupon && (
                <div className="flex items-center justify-between bg-green-50 px-3 py-2 rounded mt-2">
                  <span className="text-green-700 text-sm font-semibold">
                    {appliedCoupon} Applied
                  </span>
                  <button
                    onClick={() => setAppliedCoupon(null)}
                    className="text-red-600 text-sm font-semibold hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-2 mb-6">
              <h3 className="font-semibold text-gray-900 text-sm mb-3">Available Coupons</h3>
              {mockCoupons.map((coupon) => (
                <div
                  key={coupon.code}
                  className="flex items-center justify-between bg-amber-50 border border-amber-200 rounded-lg p-3"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 text-sm">{coupon.code}</p>
                    <p className="text-gray-600 text-xs">{coupon.description}</p>
                  </div>
                  <button
                    onClick={() => {
                      setCouponCode(coupon.code);
                      setCouponError('');
                    }}
                    className="text-rose-600 text-sm font-semibold hover:text-rose-700"
                  >
                    Apply
                  </button>
                </div>
              ))}
            </div>

            <Link
              to="/checkout"
              className="w-full bg-rose-600 text-white py-4 rounded-lg font-semibold hover:bg-rose-700 transition-colors flex items-center justify-center gap-2"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
