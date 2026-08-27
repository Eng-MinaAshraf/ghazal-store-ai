import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import type { Product } from '../data/products';
import { useCartStore } from '../store/cartStore';
import { Card, CardContent } from './ui/Card';
import { Button } from './ui/Button';

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore(state => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to product details when clicking the button
    addItem(product);
  };

  return (
    <Card className="flex flex-col h-full hover:shadow-md transition-shadow duration-200">
      <Link to={`/products/${product.id}`} className="flex-grow flex flex-col">
        <div className="h-48 overflow-hidden bg-gray-100">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
        <CardContent className="flex-grow flex flex-col">
          <div className="text-xs font-medium text-blue-600 mb-1">{product.category}</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">{product.name}</h3>
          <div className="text-sm text-gray-500 mb-4 line-clamp-2">{product.description}</div>
          
          <div className="mt-auto flex items-center justify-between">
            <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
            <div className="flex items-center text-yellow-500 text-sm">
              ★ {product.rating}
            </div>
          </div>
        </CardContent>
      </Link>
      <div className="px-4 pb-4">
        <Button 
          fullWidth 
          onClick={handleAddToCart}
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </div>
    </Card>
  );
}
