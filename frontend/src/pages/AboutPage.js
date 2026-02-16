import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Heart, Users, Leaf, Award } from 'lucide-react';

const AboutPage = () => {
  const values = [
    {
      icon: <Leaf className="w-12 h-12 text-[#4CAF50]" />,
      title: "Sustainability",
      description: "We're committed to protecting our planet by creating products that are 100% natural and biodegradable."
    },
    {
      icon: <Heart className="w-12 h-12 text-[#4CAF50]" />,
      title: "Quality Craftsmanship",
      description: "Each product is handmade with care and attention to detail by skilled artisans."
    },
    {
      icon: <Users className="w-12 h-12 text-[#4CAF50]" />,
      title: "Community Support",
      description: "We empower local artisan communities and preserve traditional crafting techniques."
    },
    {
      icon: <Award className="w-12 h-12 text-[#4CAF50]" />,
      title: "Excellence",
      description: "We strive for excellence in every product, ensuring durability and functionality."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-[#5D4037] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1620649199320-83d3309a690e?q=80&w=2000&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl font-bold mb-6" data-testid="about-title">
              Our Story
            </h1>
            <p className="text-xl text-stone-200 leading-relaxed">
              A journey of tradition, sustainability, and craftsmanship
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Story */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-lg text-stone-700 leading-relaxed"
          >
            <p>
              Coir & Craft was born from a deep love for nature and a commitment to sustainable living. 
              Our journey began in the lush coconut groves of Kerala, India, where coconut fiber (coir) 
              has been a part of traditional life for centuries.
            </p>
            <p>
              We discovered that this amazing natural material, often overlooked, had incredible potential 
              to create beautiful, functional products that are kind to the environment. Working with local 
              artisans who have mastered the craft over generations, we began creating bird nests, planters, 
              and baskets that bring nature into everyday life.
            </p>
            <p>
              Every product we make tells a story—a story of skilled hands weaving natural fibers, of 
              communities coming together, and of choosing sustainability over convenience. We believe 
              that small choices, like using a natural coconut fiber planter instead of plastic, can make 
              a big difference.
            </p>
            <p>
              Today, Coir & Craft is more than just a brand. It's a movement towards conscious living, 
              supporting artisans, and celebrating the beauty of natural materials. Join us in making the 
              world a greener place, one handcrafted product at a time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#5D4037] mb-4">
              Our Values
            </h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#F5F5F4] rounded-2xl p-8"
                data-testid={`value-card-${index}`}
              >
                <div className="mb-4">{value.icon}</div>
                <h3 className="font-['Playfair_Display'] text-2xl font-semibold text-[#5D4037] mb-3">
                  {value.title}
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Artisan Section */}
      <section className="py-16 md:py-24 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?q=80&w=2000&auto=format&fit=crop"
                alt="Artisan crafting"
                className="rounded-2xl shadow-lg"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#5D4037] mb-6">
                Meet Our Artisans
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  Behind every product is a skilled artisan who has dedicated years to mastering the 
                  craft of working with coconut fiber. These talented individuals bring generations 
                  of knowledge and a deep connection to their craft.
                </p>
                <p>
                  By choosing Coir & Craft, you're not just buying a product—you're supporting families, 
                  preserving traditional skills, and helping sustain rural communities that have kept 
                  these crafts alive.
                </p>
                <p>
                  We work directly with artisan cooperatives, ensuring fair wages and good working 
                  conditions. Every purchase you make helps provide stable livelihoods and keeps these 
                  beautiful traditions alive for future generations.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;