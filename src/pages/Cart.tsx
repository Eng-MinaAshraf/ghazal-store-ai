import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { Button } from '../components/ui/Button';

export function Cart() {
  const { items, removeItem, updateQuantity, getSubtotal } = useCartStore();
  const navigate = useNavigate();
  const subtotal = getSubtotal();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="bg-blue-50 p-6 rounded-full mb-6">
          <ShoppingBag className="w-16 h-16 text-blue-400" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md text-center text-lg">Looks like you haven't added anything to your cart yet.</p>
        <Button size="lg" onClick={() => navigate('/products')}>
          Start Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="w-full lg:w-2/3 flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <ul className="divide-y divide-gray-200">
            {items.map((item) => (
              <li key={item.product.id} className="p-4 sm:p-6 flex flex-col sm:flex-row gap-4 items-center sm:items-start">
                <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden border border-gray-200">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                
                <div className="flex-1 flex flex-col sm:flex-row justify-between w-full">
                  <div className="flex flex-col text-center sm:text-left">
                    <h3 className="text-lg font-medium text-gray-900">
                      <Link to={`/products/${item.product.id}`} className="hover:text-blue-600 transition-colors">
                        {item.product.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">{item.product.category}</p>
                    <p className="mt-2 text-lg font-bold text-gray-900">${item.product.price.toFixed(2)}</p>
                  </div>
                  
                  <div className="flex flex-col items-center sm:items-end justify-between mt-4 sm:mt-0">
                    <div className="flex items-center border border-gray-300 rounded-md bg-white">
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="p-1.5 text-gray-600 hover:bg-gray-100 disabled:opacity-50 transition-colors"
                        aria-label={`Decrease quantity of ${item.product.name}`}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 text-center font-medium text-sm" aria-live="polite">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        disabled={item.quantity >= 10}
                        className="p-1.5 text-gray-600 hover:bg-gray-100 disabled:opacity-50 transition-colors"
                        aria-label={`Increase quantity of ${item.product.name}`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => removeItem(item.product.id)}
                      className="mt-4 flex items-center text-sm font-medium text-red-600 hover:text-red-500 transition-colors"
                      aria-label={`Remove ${item.product.name} from cart`}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="w-full lg:w-1/3">
        <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 sticky top-24">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Shipping</span>
              <span className="font-medium text-gray-900">Calculated at checkout</span>
            </div>
            <div className="border-t border-gray-200 pt-4 flex items-center justify-between">
              <span className="text-lg font-bold text-gray-900">Total estimated</span>
              <span className="text-xl font-black text-gray-900">${subtotal.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="mt-8 space-y-4">
            <Button size="lg" fullWidth onClick={() => navigate('/checkout')} className="font-bold">
              Proceed to Checkout <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <div className="text-center text-sm text-gray-500">
              <p>or <Link to="/products" className="text-blue-600 font-medium hover:underline">Continue Shopping</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
