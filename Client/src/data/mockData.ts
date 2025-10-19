import { Product, Coupon } from '../types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Classic Cotton T-Shirt',
    brand: 'Urban Style',
    price: 499,
    originalPrice: 1299,
    discount: 62,
    image: 'https://images.pexels.com/photos/1126993/pexels-photo-1126993.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1126993/pexels-photo-1126993.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'men-tshirts',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Navy'],
    rating: 4.3,
    reviews: 1250,
    description: 'Premium cotton t-shirt with comfortable fit',
    features: ['100% Cotton', 'Machine Wash', 'Regular Fit']
  },
  {
    id: '2',
    name: 'Floral Print Dress',
    brand: 'Vogue Fashion',
    price: 1299,
    originalPrice: 2999,
    discount: 57,
    image: 'https://images.pexels.com/photos/1050244/pexels-photo-1050244.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1050244/pexels-photo-1050244.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1721558/pexels-photo-1721558.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'women-dresses',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Pink', 'Blue', 'Yellow'],
    rating: 4.5,
    reviews: 2340,
    description: 'Beautiful floral print dress perfect for summer',
    features: ['Polyester Blend', 'Hand Wash', 'A-Line Fit']
  },
  {
    id: '3',
    name: 'Slim Fit Denim Jeans',
    brand: 'Denim Co',
    price: 1599,
    originalPrice: 3499,
    discount: 54,
    image: 'https://images.pexels.com/photos/603022/pexels-photo-603022.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/603022/pexels-photo-603022.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1082526/pexels-photo-1082526.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'men-jeans',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Blue', 'Black', 'Grey'],
    rating: 4.2,
    reviews: 890,
    description: 'Comfortable slim fit denim jeans',
    features: ['Stretch Denim', 'Machine Wash', 'Slim Fit']
  },
  {
    id: '4',
    name: 'Formal Shirt White',
    brand: 'Elite Formals',
    price: 899,
    originalPrice: 2199,
    discount: 59,
    image: 'https://images.pexels.com/photos/2955376/pexels-photo-2955376.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/2955376/pexels-photo-2955376.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'men-shirts',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Blue', 'Pink'],
    rating: 4.4,
    reviews: 567,
    description: 'Classic formal shirt for office wear',
    features: ['Cotton Blend', 'Machine Wash', 'Regular Fit']
  },
  {
    id: '5',
    name: 'Ethnic Kurti Set',
    brand: 'Ethnic Wear',
    price: 1799,
    originalPrice: 3999,
    discount: 55,
    image: 'https://images.pexels.com/photos/3585089/pexels-photo-3585089.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/3585089/pexels-photo-3585089.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'women-ethnic',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Red', 'Blue', 'Green'],
    rating: 4.6,
    reviews: 1890,
    description: 'Traditional ethnic kurti set',
    features: ['Cotton', 'Hand Wash', 'A-Line Fit']
  },
  {
    id: '6',
    name: 'Sneakers Sports',
    brand: 'SportMax',
    price: 2499,
    originalPrice: 4999,
    discount: 50,
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'footwear',
    sizes: ['6', '7', '8', '9', '10'],
    colors: ['White', 'Black', 'Blue'],
    rating: 4.5,
    reviews: 3456,
    description: 'Comfortable sports sneakers',
    features: ['Mesh Upper', 'Cushioned Sole', 'Breathable']
  },
  {
    id: '7',
    name: 'Leather Handbag',
    brand: 'Luxe Bags',
    price: 2999,
    originalPrice: 6999,
    discount: 57,
    image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'accessories',
    sizes: ['One Size'],
    colors: ['Brown', 'Black', 'Tan'],
    rating: 4.7,
    reviews: 678,
    description: 'Premium leather handbag',
    features: ['Genuine Leather', 'Multiple Pockets', 'Spacious']
  },
  {
    id: '8',
    name: 'Winter Jacket',
    brand: 'WinterWear',
    price: 3499,
    originalPrice: 7999,
    discount: 56,
    image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'men-winterwear',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Navy', 'Olive'],
    rating: 4.6,
    reviews: 1234,
    description: 'Warm winter jacket with hood',
    features: ['Water Resistant', 'Insulated', 'Hood']
  }
];

export const categories = [
  { id: 'men-tshirts', name: "Men's T-Shirts", parent: 'men' },
  { id: 'men-shirts', name: "Men's Shirts", parent: 'men' },
  { id: 'men-jeans', name: "Men's Jeans", parent: 'men' },
  { id: 'men-winterwear', name: "Men's Winter Wear", parent: 'men' },
  { id: 'women-dresses', name: "Women's Dresses", parent: 'women' },
  { id: 'women-ethnic', name: "Women's Ethnic Wear", parent: 'women' },
  { id: 'footwear', name: 'Footwear', parent: 'all' },
  { id: 'accessories', name: 'Accessories', parent: 'all' }
];

export const mockCoupons: Coupon[] = [
  {
    code: 'WELCOME200',
    discount: 200,
    minPurchase: 1499,
    description: 'Get ₹200 off on orders above ₹1499'
  },
  {
    code: 'SAVE500',
    discount: 500,
    minPurchase: 2999,
    description: 'Get ₹500 off on orders above ₹2999'
  },
  {
    code: 'FLAT1000',
    discount: 1000,
    minPurchase: 4999,
    description: 'Get ₹1000 off on orders above ₹4999'
  }
];
