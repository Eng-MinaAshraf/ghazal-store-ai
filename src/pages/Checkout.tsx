import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle, Lock } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';

const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  zipCode: z.string().min(4, 'ZIP code is required'),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export function Checkout() {
  const { items, getSubtotal, clearCart } = useCartStore();
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);
  const subtotal = getSubtotal();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = async (data: CheckoutFormData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Order submitted:', data);
    clearCart();
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl shadow-sm border border-gray-100 max-w-2xl mx-auto text-center p-8">
        <div className="bg-green-100 p-4 rounded-full mb-6">
          <CheckCircle className="w-16 h-16 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Order Confirmed!</h2>
        <p className="text-gray-600 mb-8 text-lg">
          Thank you for your purchase. We've received your order and will email you a receipt and shipping confirmation shortly.
        </p>
        <Button size="lg" onClick={() => navigate('/products')}>
          Continue Shopping
        </Button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
        <Button onClick={() => navigate('/products')}>Back to Products</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
      <div className="w-full lg:w-2/3">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 sm:p-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Checkout Details</h1>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Full Name"
                  {...register('fullName')}
                  error={errors.fullName?.message}
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  {...register('email')}
                  error={errors.email?.message}
                  required
                />
              </div>

              <Input
                label="Phone Number"
                type="tel"
                {...register('phone')}
                error={errors.phone?.message}
                required
              />

              <Input
                label="Street Address"
                {...register('address')}
                error={errors.address?.message}
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="City"
                  {...register('city')}
                  error={errors.city?.message}
                  required
                />
                <Input
                  label="ZIP / Postal Code"
                  {...register('zipCode')}
                  error={errors.zipCode?.message}
                  required
                />
              </div>

              <div className="pt-6 border-t border-gray-200 mt-8">
                <div className="flex items-center gap-2 text-gray-600 mb-6 bg-gray-50 p-4 rounded-md">
                  <Lock className="w-5 h-5 text-gray-500" />
                  <span className="text-sm">This is a demo checkout. No payment information is required.</span>
                </div>
                
                <Button 
                  type="submit" 
                  size="lg" 
                  fullWidth 
                  disabled={isSubmitting}
                  className="font-bold text-lg"
                >
                  {isSubmitting ? 'Processing...' : `Place Order • $${subtotal.toFixed(2)}`}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/3">
        <Card className="sticky top-24 bg-gray-50">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>
            
            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
              {items.map(item => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <div className="flex gap-2 text-gray-600">
                    <span className="font-medium text-gray-900">{item.quantity}x</span>
                    <span className="line-clamp-1">{item.product.name}</span>
                  </div>
                  <span className="font-medium text-gray-900 whitespace-nowrap ml-4">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="border-t border-gray-200 pt-4 space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-900 pt-3 border-t border-gray-200">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
