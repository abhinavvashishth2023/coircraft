import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Leaf, Droplets, Wind, Recycle, Shield, Sprout, ArrowRight } from 'lucide-react';

const WhyCoirPage = () => {
  const benefits = [
    {
      icon: <Leaf className="w-10 h-10 text-[#4CAF50]" />,
      title: "100% Natural & Biodegradable",
      description: "Coconut fiber is completely natural and breaks down naturally without harming the environment. Unlike plastic products that take hundreds of years to decompose, coir returns to the earth safely."
    },
    {
      icon: <Droplets className="w-10 h-10 text-[#4CAF50]" />,
      title: "Excellent Water Retention",
      description: "Coir fibers naturally retain moisture while providing excellent drainage. This makes them perfect for planters and grow bags, helping your plants thrive with less frequent watering."
    },
    {
      icon: <Wind className="w-10 h-10 text-[#4CAF50]" />,
      title: "Breathable & Ventilated",
      description: "The natural structure of coconut fiber allows for excellent air circulation. This is crucial for healthy plant roots and provides comfortable, well-ventilated homes for birds."
    },
    {
      icon: <Shield className="w-10 h-10 text-[#4CAF50]" />,
      title: "Durable & Long-lasting",
      description: "Despite being natural, coir is incredibly strong and resistant to weather. Our products maintain their integrity through seasons, providing long-lasting value."
    },
    {
      icon: <Recycle className="w-10 h-10 text-[#4CAF50]" />,
      title: "Sustainable & Renewable",
      description: "Coconut fiber is a byproduct of coconut farming, making it a sustainable choice. By using coir, we're giving value to what would otherwise be waste material."
    },
    {
      icon: <Sprout className="w-10 h-10 text-[#4CAF50]" />,
      title: "Safe for Plants & Animals",
      description: "Free from chemicals and synthetic materials, coir products are safe for plants, birds, and other wildlife. They create healthy, natural habitats."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#5D4037] to-[#4E342E] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1620649199320-83d3309a690e?q=80&w=2000&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Leaf className="w-16 h-16 mx-auto mb-6 text-[#4CAF50]" />
            <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl font-bold mb-6" data-testid="why-coir-title">
              Why Coconut Fiber?
            </h1>
            <p className="text-xl text-stone-200 leading-relaxed">
              Discover the amazing benefits of this natural, sustainable material
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-semibold text-[#5D4037] mb-6">
              Nature's Perfect Material
            </h2>
            <p className="text-lg text-stone-600 leading-relaxed">
              Coconut fiber, also known as coir, is the fibrous material found between the hard internal 
              shell and the outer coat of a coconut. For centuries, communities in tropical regions have 
              used this remarkable material for its strength, durability, and versatility. Today, as we 
              seek sustainable alternatives to synthetic materials, coconut fiber stands out as nature's 
              perfect solution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#5D4037] mb-4">
              Benefits of Coconut Fiber
            </h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              Why coir is the smart choice for eco-conscious living
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#F5F5F4] rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300"
                data-testid={`benefit-card-${index}`}
              >
                <div className="mb-4">{benefit.icon}</div>
                <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#5D4037] mb-3">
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

      {/* Comparison Section */}
      <section className="py-16 md:py-24 bg-[#FDFBF7]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#5D4037] mb-4">
              Coir vs. Synthetic Materials
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#E8F5E9] rounded-2xl p-8 border-2 border-[#4CAF50]"
            >
              <h3 className="font-['Playfair_Display'] text-2xl font-semibold text-[#5D4037] mb-4">
                Coconut Fiber (Coir)
              </h3>
              <ul className="space-y-3 text-stone-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] mt-1">✓</span>
                  <span>100% biodegradable & natural</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] mt-1">✓</span>
                  <span>Renewable & sustainable source</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] mt-1">✓</span>
                  <span>No harmful chemicals</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] mt-1">✓</span>
                  <span>Supports local artisans</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] mt-1">✓</span>
                  <span>Naturally weather-resistant</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-stone-100 rounded-2xl p-8"
            >
              <h3 className="font-['Playfair_Display'] text-2xl font-semibold text-[#5D4037] mb-4">
                Plastic & Synthetic Materials
              </h3>
              <ul className="space-y-3 text-stone-600">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Takes 100+ years to decompose</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Made from non-renewable petroleum</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Contains harmful chemicals</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Mass-produced in factories</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Degrades and becomes brittle</span>
                </li>
              </ul>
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
          >
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold mb-6">
              Make the Switch to Natural
            </h2>
            <p className="text-xl text-stone-200 mb-8 leading-relaxed">
              Choose coconut fiber products and join the movement towards sustainable, eco-friendly living. 
              Every purchase makes a difference for our planet.
            </p>
            <Link to="/shop">
              <Button className="bg-[#4CAF50] hover:bg-[#45a049] text-white rounded-full px-10 py-6 text-lg font-medium" data-testid="shop-cta-btn">
                Shop Eco-Friendly Products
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

export default WhyCoirPage;