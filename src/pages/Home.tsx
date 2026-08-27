import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function Home() {
  return (
    <div className="flex flex-col gap-12 py-8">
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 sm:p-16 text-white text-center shadow-lg">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Welcome to Ghazal Store
        </h1>
        <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto mb-8">
          Discover our curated collection of premium electronics, comfortable apparel, and essential home goods designed for modern living.
        </p>
        <Link to="/products">
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 border-none font-bold">
            Shop Now <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center flex flex-col items-center">
          <div className="bg-blue-100 p-4 rounded-full mb-4">
            <ShoppingBag className="h-8 w-8 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold mb-2">Premium Quality</h3>
          <p className="text-gray-600">We carefully curate our products to ensure the highest quality standards for our customers.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center flex flex-col items-center">
          <div className="bg-indigo-100 p-4 rounded-full mb-4">
            <ShoppingBag className="h-8 w-8 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold mb-2">Fast Shipping</h3>
          <p className="text-gray-600">Enjoy fast and reliable shipping on all orders, directly to your doorstep.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center flex flex-col items-center">
          <div className="bg-purple-100 p-4 rounded-full mb-4">
            <ShoppingBag className="h-8 w-8 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold mb-2">Secure Checkout</h3>
          <p className="text-gray-600">Your security is our priority. We use industry-standard encryption for all payments.</p>
        </div>
      </section>
    </div>
  );
}
