import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Bird, Sprout, Package, Heart } from 'lucide-react';
import axios from 'axios';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await axios.get(`${API}/products`);
      setFeaturedProducts(response.data.slice(0, 3));
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const benefits = [
    {
      icon: <Leaf className="w-8 h-8 text-[#4CAF50]" />,
      title: "100% Natural",
      description: "Made entirely from coconut fiber, no synthetic materials"
    },
    {
      icon: <Heart className="w-8 h-8 text-[#4CAF50]" />,
      title: "Eco-Friendly",
      description: "Biodegradable and sustainable, safe for the environment"
    },
    {
      icon: <Sprout className="w-8 h-8 text-[#4CAF50]" />,
      title: "Breathable",
      description: "Natural ventilation for healthy plants and birds"
    },
    {
      icon: <Package className="w-8 h-8 text-[#4CAF50]" />,
      title: "Handcrafted",
      description: "Each piece lovingly made by skilled artisans"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden" data-testid="hero-section">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=2000&auto=format&fit=crop)',
            filter: 'brightness(0.4)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#5D4037]/60 to-transparent" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-[#4CAF50] text-sm uppercase tracking-widest mb-4 font-medium">
                Naturally Sustainable Living
              </p>
              <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl font-bold text-white leading-tight mb-6" data-testid="hero-title">
                Handcrafted from Coconut Fiber
              </h1>
              <p className="text-xl text-stone-200 leading-relaxed mb-8">
                Embrace eco-friendly living with our artisan-crafted bird nests, planters, and baskets. 
                Each piece tells a story of sustainability and care for nature.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/shop">
                  <Button className="bg-[#4CAF50] hover:bg-[#45a049] text-white rounded-full px-8 py-6 text-lg font-medium transition-all duration-300" data-testid="shop-now-btn">
                    Shop Now
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/why-coir">
                  <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#5D4037] rounded-full px-8 py-6 text-lg font-medium transition-all duration-300" data-testid="learn-more-btn">
                    Why Coconut Fiber?
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#5D4037] mb-4">
              Why Choose Coir?
            </h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              Natural coconut fiber brings the best of nature to your home
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#F5F5F4] p-8 rounded-2xl text-center hover:shadow-lg transition-shadow duration-300"
                data-testid={`benefit-card-${index}`}
              >
                <div className="flex justify-center mb-4">{benefit.icon}</div>
                <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#5D4037] mb-2">
                  {benefit.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#5D4037] mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              Discover our handcrafted collection of eco-friendly products
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={`/product/${product.id}`}>
                  <div className="group bg-white border border-stone-100 overflow-hidden rounded-lg hover:shadow-lg transition-all duration-300" data-testid={`featured-product-${index}`}>
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={product.images && product.images.length > 0 ? product.images[0] : product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-xs text-[#4CAF50] uppercase tracking-widest mb-2">
                        {product.category}
                      </p>
                      <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#5D4037] mb-2">
                        {product.name}
                      </h3>
                      <p className="text-stone-600 text-sm mb-4 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-[#5D4037]">₹{product.price}</span>
                        <span className="text-sm text-stone-500">In stock: {product.stock}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/shop">
              <Button className="bg-[#5D4037] hover:bg-[#4E342E] text-white rounded-full px-8 py-6 text-lg font-medium" data-testid="view-all-products-btn">
                View All Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="https://coirgarden.com/cdn/shop/products/hanging-flower-pots_6d467982-16eb-4bea-af75-0c598d595c7e.jpg?v=1659167622"
                alt="Artisan hands crafting"
                className="rounded-2xl shadow-lg"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-[#4CAF50] text-sm uppercase tracking-widest mb-4 font-medium">
                Our Story
              </p>
              <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#5D4037] mb-6">
                Crafted by Hand, Inspired by Nature
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  Every piece at Coir & Craft is lovingly handmade by skilled artisans who have 
                  perfected the art of working with coconut fiber over generations.
                </p>
                <p>
                  We believe in sustainable living and supporting local communities. Our products 
                  are not just eco-friendly alternatives—they're a celebration of traditional 
                  craftsmanship and nature's bounty.
                </p>
                <p>
                  From bird nests that provide safe havens for our feathered friends to planters 
                  that help your garden thrive, each product is a testament to the beauty of 
                  natural materials.
                </p>
              </div>
              <Link to="/about" className="inline-block mt-8">
                <Button className="bg-[#5D4037] hover:bg-[#4E342E] text-white rounded-full px-8 py-3" data-testid="about-us-btn">
                  Learn More About Us
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-[#5D4037] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Bird className="w-16 h-16 mx-auto mb-6 text-[#4CAF50]" />
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold mb-6">
              Go Green with Every Purchase
            </h2>
            <p className="text-xl text-stone-200 mb-8 leading-relaxed">
              Join our community of nature lovers and eco-conscious individuals. 
              Make a difference, one handcrafted product at a time.
            </p>
            <Link to="/shop">
              <Button className="bg-[#4CAF50] hover:bg-[#45a049] text-white rounded-full px-10 py-6 text-lg font-medium" data-testid="cta-explore-btn">
                Explore Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
