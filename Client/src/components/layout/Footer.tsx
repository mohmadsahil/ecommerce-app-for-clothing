import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-4">ONLINE SHOPPING</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Men</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Women</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kids</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Home & Living</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Beauty</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">CUSTOMER POLICIES</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Track Orders</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cancellation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">USEFUL LINKS</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Site Map</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Corporate Information</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Whitehat</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">EXPERIENCE APP</h3>
            <div className="space-y-3 mb-6">
              <a href="#" className="block">
                <img src="https://images.pexels.com/photos/5632381/pexels-photo-5632381.jpeg?auto=compress&cs=tinysrgb&w=200"
                     alt="Google Play"
                     className="h-12 rounded" />
              </a>
              <a href="#" className="block">
                <img src="https://images.pexels.com/photos/5632382/pexels-photo-5632382.jpeg?auto=compress&cs=tinysrgb&w=200"
                     alt="App Store"
                     className="h-12 rounded" />
              </a>
            </div>
            <h3 className="text-white font-semibold mb-4">KEEP IN TOUCH</h3>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
          <p>&copy; 2024 StyleHub. All rights reserved.</p>
          <p className="mt-2">Made with love in India</p>
        </div>
      </div>
    </footer>
  );
}
