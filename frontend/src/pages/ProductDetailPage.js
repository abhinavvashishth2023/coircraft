import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { ShoppingCart, Leaf, Package, CheckCircle2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`${API}/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
      toast.error('Product not found');
    }
  };

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FDFBF7]">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <p className="text-xl text-stone-600">Loading...</p>
        </div>
      </div>
    );
  }

  const productImages = product.images && product.images.length > 0 
    ? product.images 
    : [product.image_url].filter(Boolean);

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/shop" className="inline-flex items-center text-stone-600 hover:text-[#5D4037] mb-8" data-testid="back-to-shop">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
              <img
                src={productImages[selectedImageIndex]}
                alt={product.name}
                className="w-full h-[500px] object-cover"
                data-testid="product-image"
              />
            </div>
            
            {productImages.length > 1 && (
              <div className="grid grid-cols-4 gap-3 mt-4">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`relative rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImageIndex === index 
                        ? 'border-[#4CAF50] ring-2 ring-[#4CAF50]/30' 
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                    data-testid={`thumbnail-${index}`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-20 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-4">
              <p className="text-sm text-[#4CAF50] uppercase tracking-widest mb-2 font-medium">
                {product.category}
              </p>
              <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#5D4037] mb-4" data-testid="product-name">
                {product.name}
              </h1>
              <p className="text-3xl font-bold text-[#5D4037] mb-6" data-testid="product-price">₹{product.price}</p>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-[#5D4037] mb-2">Description</h3>
              <p className="text-stone-600 leading-relaxed" data-testid="product-description">
                {product.description}
              </p>
            </div>

            {product.usage_instructions && (
              <div className="mb-6">
                <h3 className="font-semibold text-[#5D4037] mb-2">Usage Instructions</h3>
                <p className="text-stone-600 leading-relaxed" data-testid="product-usage">
                  {product.usage_instructions}
                </p>
              </div>
            )}

            {/* Product Features */}
            <div className="bg-[#E8F5E9] rounded-xl p-6 mb-6">
              <h3 className="font-semibold text-[#5D4037] mb-4">Product Features</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Leaf className="w-5 h-5 text-[#4CAF50] mt-0.5" />
                  <div>
                    <p className="font-medium text-[#5D4037]">Material</p>
                    <p className="text-sm text-stone-600">100% Natural Coconut Coir</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50] mt-0.5" />
                  <div>
                    <p className="font-medium text-[#5D4037]">Eco-Friendly</p>
                    <p className="text-sm text-stone-600">Biodegradable & Sustainable</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Package className="w-5 h-5 text-[#4CAF50] mt-0.5" />
                  <div>
                    <p className="font-medium text-[#5D4037]">Handmade</p>
                    <p className="text-sm text-stone-600">Crafted by Skilled Artisans</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stock & Quantity */}
            <div className="mb-6">
              <p className={`text-sm font-medium mb-3 ${product.stock > 0 ? 'text-[#4CAF50]' : 'text-red-500'}`} data-testid="product-stock">
                {product.stock > 0 ? `${product.stock} items in stock` : 'Out of stock'}
              </p>
              
              {product.stock > 0 && (
                <div className="flex items-center gap-4">
                  <label className="font-medium text-stone-700">Quantity:</label>
                  <div className="flex items-center border border-stone-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 hover:bg-stone-100 transition-colors"
                      data-testid="decrease-quantity"
                    >
                      -
                    </button>
                    <span className="px-6 py-2 border-x border-stone-300" data-testid="quantity-display">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="px-4 py-2 hover:bg-stone-100 transition-colors"
                      data-testid="increase-quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 bg-[#5D4037] hover:bg-[#4E342E] text-white rounded-full py-6 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="add-to-cart-btn"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetailPage;