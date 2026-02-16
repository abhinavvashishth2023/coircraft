import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const WHATSAPP_NUMBER = '919876543210';

const CheckoutPage = () => {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [cartProducts, setCartProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  useEffect(() => {
    if (user) {
      setCustomerName(user.full_name || '');
      setCustomerEmail(user.email || '');
    }
    loadCartProducts();
  }, [cart, user]);

  const loadCartProducts = async () => {
    if (!cart?.items || cart.items.length === 0) {
      setLoading(false);
      navigate('/cart');
      return;
    }

    try {
      const productPromises = cart.items.map(item =>
        axios.get(`${API}/products/${item.product_id}`)
      );
      const responses = await Promise.all(productPromises);
      const productsWithQuantity = responses.map((res, index) => ({
        ...res.data,
        quantity: cart.items[index].quantity
      }));
      setCartProducts(productsWithQuantity);
    } catch (error) {
      console.error('Error loading cart products:', error);
      toast.error('Failed to load cart items');
    } finally {
      setLoading(false);
    }
  };

  const total = cartProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0);

  const handleWhatsAppOrder = async (e) => {
    e.preventDefault();

    if (!customerName || !customerEmail || !customerPhone) {
      toast.error('Please fill in all fields');
      return;
    }

    const orderItems = cartProducts.map(p => ({
      product_id: p.id,
      name: p.name,
      quantity: p.quantity,
      price: p.price
    }));

    try {
      await axios.post(`${API}/orders`, {
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        items: orderItems,
        total_amount: total
      });

      const orderText = `*New Order from Coir & Craft*\n\n*Customer Details:*\nName: ${customerName}\nEmail: ${customerEmail}\nPhone: ${customerPhone}\n\n*Order Items:*\n${cartProducts.map(p => `${p.name} - Qty: ${p.quantity} - ₹${p.price * p.quantity}`).join('\n')}\n\n*Total: ₹${total.toFixed(2)}*\n\nPlease confirm my order. Thank you!`;
      
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderText)}`;
      
      window.open(whatsappUrl, '_blank');
      
      toast.success('Redirecting to WhatsApp...');
      
      setTimeout(() => {
        clearCart();
        navigate('/');
      }, 2000);
    } catch (error) {
      console.error('Error creating order:', error);
      toast.error('Failed to create order');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FDFBF7]">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <p className="text-xl text-stone-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#5D4037] mb-2" data-testid="checkout-title">
            Checkout
          </h1>
          <p className="text-stone-600">Complete your order via WhatsApp</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Customer Details Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#5D4037] mb-6">
              Your Details
            </h2>
            <form onSubmit={handleWhatsAppOrder} className="space-y-4" data-testid="checkout-form">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                  placeholder="John Doe"
                  data-testid="customer-name-input"
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  required
                  placeholder="john@example.com"
                  data-testid="customer-email-input"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  required
                  placeholder="+91 9876543210"
                  data-testid="customer-phone-input"
                />
              </div>

              <div className="bg-[#E8F5E9] rounded-lg p-4 mt-6">
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#4CAF50] mt-0.5" />
                  <div>
                    <p className="font-medium text-[#5D4037] mb-1">Order via WhatsApp</p>
                    <p className="text-sm text-stone-600">
                      Clicking the button below will open WhatsApp with your order details pre-filled. 
                      You can review and send the message to complete your order.
                    </p>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full py-6 text-lg mt-6"
                data-testid="whatsapp-order-btn"
              >
                <MessageCircle className="mr-2 w-5 h-5" />
                Order via WhatsApp
              </Button>
            </form>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#5D4037] mb-6">
              Order Summary
            </h2>
            <div className="space-y-4 mb-6" data-testid="order-items">
              {cartProducts.map((product, index) => (
                <div key={product.id} className="flex gap-4 pb-4 border-b border-stone-200" data-testid={`checkout-item-${index}`}>
                  <img
                    src={product.images && product.images.length > 0 ? product.images[0] : product.image_url}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#5D4037]">{product.name}</h3>
                    <p className="text-sm text-stone-500">Qty: {product.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#5D4037]">₹{(product.price * product.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-stone-300 pt-4">
              <div className="flex justify-between text-lg mb-2">
                <span className="text-stone-600">Subtotal</span>
                <span className="text-stone-800" data-testid="checkout-subtotal">₹{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-2xl font-bold text-[#5D4037]">
                <span>Total</span>
                <span data-testid="checkout-total">₹{total.toFixed(2)}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CheckoutPage;