export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  image: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Noise-Canceling Headphones',
    description: 'Premium over-ear headphones with active noise cancellation and 30-hour battery life.',
    price: 299.99,
    category: 'Electronics',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
  },
  {
    id: '2',
    name: 'Minimalist Mechanical Keyboard',
    description: 'Tenkeyless mechanical keyboard with tactile switches and customizable RGB backlight.',
    price: 129.50,
    category: 'Electronics',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80',
  },
  {
    id: '3',
    name: 'Ergonomic Office Chair',
    description: 'Adjustable mesh office chair with lumbar support designed for long working hours.',
    price: 245.00,
    category: 'Furniture',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=500&q=80',
  },
  {
    id: '4',
    name: 'Smart Fitness Watch',
    description: 'Water-resistant fitness tracker with heart rate monitor, sleep tracking, and built-in GPS.',
    price: 199.99,
    category: 'Wearables',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&q=80',
  },
  {
    id: '5',
    name: 'Organic Cotton T-Shirt',
    description: 'Soft, breathable organic cotton t-shirt available in multiple earthy tones.',
    price: 24.99,
    category: 'Clothing',
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80',
  },
  {
    id: '6',
    name: 'Ceramic Coffee Mug',
    description: 'Handcrafted ceramic mug with a matte finish, perfect for your morning brew.',
    price: 18.50,
    category: 'Home',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&q=80',
  },
];
