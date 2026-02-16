import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { toast } from 'sonner';

const ContactPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      toast.success('Message sent! We\'ll get back to you soon.');
      setName('');
      setEmail('');
      setMessage('');
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#5D4037] to-[#4E342E] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl font-bold mb-6" data-testid="contact-title">
              Get in Touch
            </h1>
            <p className="text-xl text-stone-200 leading-relaxed">
              We'd love to hear from you. Reach out with any questions or feedback!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-semibold text-[#5D4037] mb-6">
                Contact Information
              </h2>
              <p className="text-stone-600 mb-8 leading-relaxed">
                Feel free to reach out through any of these channels. We're here to help!
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4" data-testid="contact-email">
                  <div className="bg-[#E8F5E9] p-3 rounded-full">
                    <Mail className="w-6 h-6 text-[#4CAF50]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#5D4037] mb-1">Email</h3>
                    <p className="text-stone-600">hello@coircraft.com</p>
                    <p className="text-sm text-stone-500">We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4" data-testid="contact-phone">
                  <div className="bg-[#E8F5E9] p-3 rounded-full">
                    <Phone className="w-6 h-6 text-[#4CAF50]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#5D4037] mb-1">Phone</h3>
                    <p className="text-stone-600">+91 9876543210</p>
                    <p className="text-sm text-stone-500">Mon-Sat, 9 AM - 6 PM IST</p>
                  </div>
                </div>

                <div className="flex items-start gap-4" data-testid="contact-address">
                  <div className="bg-[#E8F5E9] p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-[#4CAF50]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#5D4037] mb-1">Location</h3>
                    <p className="text-stone-600">Artisan Village</p>
                    <p className="text-stone-600">Kerala, India 695001</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 bg-[#F5F5F4] rounded-2xl p-6">
                <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#5D4037] mb-3">
                  Business Hours
                </h3>
                <div className="space-y-2 text-stone-600">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="font-medium">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="font-medium">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="font-medium">Closed</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <h2 className="font-['Playfair_Display'] text-3xl font-semibold text-[#5D4037] mb-6">
                Send us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5" data-testid="contact-form">
                <div>
                  <Label htmlFor="name">Your Name</Label>
                  <Input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="John Doe"
                    className="mt-1"
                    data-testid="contact-name-input"
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="john@example.com"
                    className="mt-1"
                    data-testid="contact-email-input"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    placeholder="Tell us how we can help you..."
                    rows={6}
                    className="mt-1"
                    data-testid="contact-message-input"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#5D4037] hover:bg-[#4E342E] text-white rounded-full py-6 text-lg disabled:opacity-50"
                  data-testid="contact-submit-btn"
                >
                  {loading ? 'Sending...' : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="pb-16 md:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-stone-200 rounded-2xl overflow-hidden h-96 flex items-center justify-center"
          >
            <p className="text-stone-600 text-lg">Map Location - Kerala, India</p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;