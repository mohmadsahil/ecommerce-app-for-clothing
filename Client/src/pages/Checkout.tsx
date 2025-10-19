import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Plus, Check, CreditCard, Smartphone, Wallet, Building } from 'lucide-react';
import { mockProducts } from '../data/mockData';

export default function Checkout() {
  const navigate = useNavigate();
  const [selectedAddress, setSelectedAddress] = useState<string>('1');
  const [selectedPayment, setSelectedPayment] = useState<string>('');
  const [showAddAddress, setShowAddAddress] = useState(false);

  const cartItems = [
    { product: mockProducts[0], size: 'L', quantity: 1 },
    { product: mockProducts[1], size: 'M', quantity: 2 }
  ];

  const addresses = [
    {
      id: '1',
      name: 'John Doe',
      mobile: '9876543210',
      address: '123 Main Street, Apartment 4B',
      locality: 'Green Park',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      type: 'home' as const
    },
    {
      id: '2',
      name: 'John Doe',
      mobile: '9876543210',
      address: '456 Business Avenue, Floor 5',
      locality: 'Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400050',
      type: 'work' as const
    }
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = 0;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = () => {
    if (!selectedAddress || !selectedPayment) {
      alert('Please select an address and payment method');
      return;
    }
    navigate('/order-confirmation');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-rose-600 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <h2 className="text-xl font-bold text-gray-900">Delivery Address</h2>
              </div>
              <button
                onClick={() => setShowAddAddress(!showAddAddress)}
                className="flex items-center gap-2 text-rose-600 font-semibold hover:text-rose-700"
              >
                <Plus className="w-4 h-4" />
                Add New
              </button>
            </div>

            {showAddAddress && (
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-gray-900 mb-4">Add New Address</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Name"
                    className="px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-rose-600"
                  />
                  <input
                    type="text"
                    placeholder="Mobile Number"
                    className="px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-rose-600"
                  />
                  <input
                    type="text"
                    placeholder="Pincode"
                    className="px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-rose-600"
                  />
                  <input
                    type="text"
                    placeholder="Locality"
                    className="px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-rose-600"
                  />
                  <input
                    type="text"
                    placeholder="Address"
                    className="md:col-span-2 px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-rose-600"
                  />
                  <input
                    type="text"
                    placeholder="City"
                    className="px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-rose-600"
                  />
                  <input
                    type="text"
                    placeholder="State"
                    className="px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-rose-600"
                  />
                </div>
                <div className="flex gap-3 mt-4">
                  <button className="flex-1 bg-rose-600 text-white py-2 rounded-lg font-semibold hover:bg-rose-700">
                    Save Address
                  </button>
                  <button
                    onClick={() => setShowAddAddress(false)}
                    className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {addresses.map((address) => (
                <label
                  key={address.id}
                  className={`block border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                    selectedAddress === address.id
                      ? 'border-rose-600 bg-rose-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="address"
                      value={address.id}
                      checked={selectedAddress === address.id}
                      onChange={(e) => setSelectedAddress(e.target.value)}
                      className="mt-1 w-5 h-5 text-rose-600"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-bold text-gray-900">{address.name}</span>
                        <span className="px-2 py-0.5 bg-gray-200 text-gray-700 text-xs rounded uppercase font-semibold">
                          {address.type}
                        </span>
                      </div>
                      <p className="text-gray-700 mb-1">{address.address}</p>
                      <p className="text-gray-700 mb-1">{address.locality}</p>
                      <p className="text-gray-700 mb-1">
                        {address.city}, {address.state} - {address.pincode}
                      </p>
                      <p className="text-gray-600 text-sm">Mobile: {address.mobile}</p>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </section>

          <section className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-rose-600 text-white rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <h2 className="text-xl font-bold text-gray-900">Payment Method</h2>
            </div>

            <div className="space-y-3">
              <label
                className={`flex items-center gap-4 border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedPayment === 'card'
                    ? 'border-rose-600 bg-rose-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={selectedPayment === 'card'}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                  className="w-5 h-5 text-rose-600"
                />
                <CreditCard className="w-6 h-6 text-gray-600" />
                <div>
                  <p className="font-semibold text-gray-900">Credit / Debit Card</p>
                  <p className="text-sm text-gray-600">Pay securely with your card</p>
                </div>
              </label>

              <label
                className={`flex items-center gap-4 border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedPayment === 'upi'
                    ? 'border-rose-600 bg-rose-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={selectedPayment === 'upi'}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                  className="w-5 h-5 text-rose-600"
                />
                <Smartphone className="w-6 h-6 text-gray-600" />
                <div>
                  <p className="font-semibold text-gray-900">UPI</p>
                  <p className="text-sm text-gray-600">Pay with Google Pay, PhonePe, Paytm</p>
                </div>
              </label>

              <label
                className={`flex items-center gap-4 border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedPayment === 'wallet'
                    ? 'border-rose-600 bg-rose-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="wallet"
                  checked={selectedPayment === 'wallet'}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                  className="w-5 h-5 text-rose-600"
                />
                <Wallet className="w-6 h-6 text-gray-600" />
                <div>
                  <p className="font-semibold text-gray-900">Wallets</p>
                  <p className="text-sm text-gray-600">Paytm, PhonePe & More</p>
                </div>
              </label>

              <label
                className={`flex items-center gap-4 border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedPayment === 'netbanking'
                    ? 'border-rose-600 bg-rose-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="netbanking"
                  checked={selectedPayment === 'netbanking'}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                  className="w-5 h-5 text-rose-600"
                />
                <Building className="w-6 h-6 text-gray-600" />
                <div>
                  <p className="font-semibold text-gray-900">Net Banking</p>
                  <p className="text-sm text-gray-600">All major banks supported</p>
                </div>
              </label>

              <label
                className={`flex items-center gap-4 border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedPayment === 'cod'
                    ? 'border-rose-600 bg-rose-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={selectedPayment === 'cod'}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                  className="w-5 h-5 text-rose-600"
                />
                <MapPin className="w-6 h-6 text-gray-600" />
                <div>
                  <p className="font-semibold text-gray-900">Cash on Delivery</p>
                  <p className="text-sm text-gray-600">Pay when you receive</p>
                </div>
              </label>
            </div>
          </section>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-20">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6">
              {cartItems.map((item, index) => (
                <div key={index} className="flex gap-3">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-20 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 text-sm">{item.product.brand}</p>
                    <p className="text-gray-600 text-xs mb-1">{item.product.name}</p>
                    <p className="text-gray-600 text-xs">
                      Size: {item.size} | Qty: {item.quantity}
                    </p>
                    <p className="font-bold text-gray-900 text-sm mt-1">
                      ₹{item.product.price * item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-3 mb-6">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Delivery Fee</span>
                <span className="text-green-600 font-semibold">FREE</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-900 pt-3 border-t border-gray-200">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              className="w-full bg-rose-600 text-white py-4 rounded-lg font-semibold hover:bg-rose-700 transition-colors"
            >
              Place Order
            </button>

            <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-green-800 text-sm">Safe & Secure Payments</p>
                  <p className="text-green-700 text-xs mt-1">
                    100% secure payment with 128-bit SSL encryption
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
