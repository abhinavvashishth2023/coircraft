import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CartPage = () => {
  const { cart, removeFromCart, fetchCart } = useCart();
  const [cartProducts, setCartProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadCartProducts();
  }, [cart]);

  const loadCartProducts = async () => {
    if (!cart?.items || cart.items.length === 0) {
      setLoading(false);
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

  const updateQuantity = async (productId, newQuantity, maxStock) => {
    if (newQuantity < 1) return;
    if (newQuantity > maxStock) {
      toast.error('Quantity exceeds available stock');
      return;
    }

    const updatedProducts = cartProducts.map(p =>
      p.id === productId ? { ...p, quantity: newQuantity } : p
    );
    setCartProducts(updatedProducts);
  };

  const handleRemove = async (productId) => {
    await removeFromCart(productId);
    await fetchCart();
  };

  const subtotal = cartProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0);
  const total = subtotal;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FDFBF7]">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <p className="text-xl text-stone-600">Loading cart...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#5D4037] mb-2" data-testid="cart-title">
            Shopping Cart
          </h1>
          <p className="text-stone-600">{cartProducts.length} items in your cart</p>
        </motion.div>

        {cartProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20 bg-white rounded-2xl"
            data-testid="empty-cart"
          >
            <ShoppingBag className="w-20 h-20 mx-auto text-stone-300 mb-4" />
            <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#5D4037] mb-2">
              Your cart is empty
            </h2>
            <p className="text-stone-600 mb-6">Start adding some eco-friendly products!</p>
            <Link to="/shop">
              <Button className="bg-[#5D4037] hover:bg-[#4E342E] text-white rounded-full px-8" data-testid="shop-now-btn">
                Shop Now
              </Button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-lg p-4 shadow-sm border border-stone-100"
                  data-testid={`cart-item-${index}`}
                >
                  <div className="flex gap-4">
                    <img
                      src={product.images && product.images.length > 0 ? product.images[0] : product.image_url}
                      alt={product.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-['Playfair_Display'] text-lg font-semibold text-[#5D4037] mb-1">
                        {product.name}
                      </h3>
                      <p className="text-sm text-stone-500 mb-2">{product.category}</p>
                      <p className="text-xl font-bold text-[#5D4037]">₹{product.price}</p>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => handleRemove(product.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                        data-testid={`remove-item-${index}`}
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                      <div className="flex items-center border border-stone-300 rounded-lg">
                        <button
                          onClick={() => updateQuantity(product.id, product.quantity - 1, product.stock)}
                          className="px-3 py-1 hover:bg-stone-100 transition-colors"
                          data-testid={`decrease-quantity-${index}`}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 py-1 border-x border-stone-300" data-testid={`quantity-${index}`}>
                          {product.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, product.quantity + 1, product.stock)}
                          className="px-3 py-1 hover:bg-stone-100 transition-colors"
                          data-testid={`increase-quantity-${index}`}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-1"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-24" data-testid="order-summary">
                <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#5D4037] mb-6">
                  Order Summary
                </h2>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal</span>
                    <span data-testid="subtotal">₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-stone-200 pt-3 flex justify-between font-bold text-lg text-[#5D4037]">
                    <span>Total</span>
                    <span data-testid="total">₹{total.toFixed(2)}</span>
                  </div>
                </div>
                <Button
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-[#5D4037] hover:bg-[#4E342E] text-white rounded-full py-6 text-lg"
                  data-testid="checkout-btn"
                >
                  Proceed to Checkout
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Link to="/shop">
                  <Button variant="outline" className="w-full mt-3 rounded-full" data-testid="continue-shopping-btn">
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CartPage;