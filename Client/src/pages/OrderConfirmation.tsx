import { Link } from 'react-router-dom';
import { CheckCircle, Package, Truck, Home } from 'lucide-react';

export default function OrderConfirmation() {
  const orderId = 'ORD' + Math.random().toString(36).substring(2, 11).toUpperCase();
  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 5);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
          <div className="mb-8">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Order Placed Successfully!
            </h1>
            <p className="text-gray-600 text-lg">
              Thank you for shopping with us
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div>
                <p className="text-sm text-gray-600 mb-1">Order ID</p>
                <p className="font-bold text-gray-900 text-lg">{orderId}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Estimated Delivery</p>
                <p className="font-bold text-gray-900 text-lg">
                  {estimatedDelivery.toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                  })}
                </p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="font-bold text-gray-900 text-xl mb-6">What happens next?</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4 text-left">
                <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Package className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Order Processing</h3>
                  <p className="text-gray-600 text-sm">
                    We're preparing your items for shipment
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 text-left">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Truck className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Out for Delivery</h3>
                  <p className="text-gray-600 text-sm">
                    Your order will be shipped within 1-2 business days
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 text-left">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Home className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Delivered</h3>
                  <p className="text-gray-600 text-sm">
                    Your order will arrive at your doorstep
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-left">
            <p className="text-amber-800 text-sm">
              <span className="font-semibold">Note:</span> You will receive an email confirmation shortly with your order details and tracking information.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/products"
              className="flex-1 bg-rose-600 text-white py-4 rounded-lg font-semibold hover:bg-rose-700 transition-colors"
            >
              Continue Shopping
            </Link>
            <button className="flex-1 bg-gray-100 text-gray-900 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
              Track Order
            </button>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">Need help with your order?</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="text-rose-600 hover:text-rose-700 font-semibold text-sm">
              Contact Support
            </a>
            <a href="#" className="text-rose-600 hover:text-rose-700 font-semibold text-sm">
              View FAQs
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
