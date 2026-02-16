import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#5D4037] text-white mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-8 h-8 text-[#4CAF50]" />
              <span className="font-['Playfair_Display'] font-bold text-2xl">Coir & Craft</span>
            </div>
            <p className="text-stone-200 text-sm leading-relaxed">
              Handcrafted from coconut fiber. Sustainable living, naturally.
            </p>
          </div>

          <div>
            <h3 className="font-['Playfair_Display'] font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-stone-200 hover:text-[#4CAF50] transition-colors">Home</Link></li>
              <li><Link to="/shop" className="text-stone-200 hover:text-[#4CAF50] transition-colors">Shop</Link></li>
              <li><Link to="/about" className="text-stone-200 hover:text-[#4CAF50] transition-colors">About Us</Link></li>
              <li><Link to="/why-coir" className="text-stone-200 hover:text-[#4CAF50] transition-colors">Why Coconut Fiber</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-['Playfair_Display'] font-semibold text-lg mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/shop?category=Bird Nests" className="text-stone-200 hover:text-[#4CAF50] transition-colors">Bird Nests</Link></li>
              <li><Link to="/shop?category=Planters" className="text-stone-200 hover:text-[#4CAF50] transition-colors">Planters</Link></li>
              <li><Link to="/shop?category=Baskets" className="text-stone-200 hover:text-[#4CAF50] transition-colors">Baskets</Link></li>
              <li><Link to="/shop?category=Grow Bags" className="text-stone-200 hover:text-[#4CAF50] transition-colors">Grow Bags</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-['Playfair_Display'] font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-1 text-[#4CAF50]" />
                <span className="text-stone-200">hello@coircraft.com</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-1 text-[#4CAF50]" />
                <span className="text-stone-200">+91 9876543210</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 text-[#4CAF50]" />
                <span className="text-stone-200">Kerala, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-500 mt-8 pt-8 text-center text-sm text-stone-300">
          <p>&copy; {new Date().getFullYear()} Coir & Craft. All rights reserved. Handcrafted with ♥ for nature.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;