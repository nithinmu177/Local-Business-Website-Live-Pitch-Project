import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import AnimatedPage from '../components/AnimatedPage';
import { motion } from 'framer-motion';
import { api } from '../services/api';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await api.sendContactMessage(formData);
      setStatus(null);
      setFormData({ name: '', email: '', message: '' });
      toast.success('Message sent successfully! We will get back to you soon.', {
        style: {
          borderRadius: '10px',
          background: document.documentElement.classList.contains('dark') ? '#483732' : '#fff',
          color: document.documentElement.classList.contains('dark') ? '#fff' : '#2b211e',
        },
      });
    } catch (error) {
      setStatus(null);
      toast.error(error.message);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <AnimatedPage>
      <div className="bg-coffee-50 dark:bg-[#1f1614] min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-coffee-900 dark:text-white mb-4"
          >
            Get in Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-coffee-600 dark:text-coffee-400 text-lg max-w-2xl mx-auto"
          >
            We'd love to hear from you. Whether you want to reserve a table, give feedback, or just say hello.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white dark:bg-coffee-800 rounded-3xl overflow-hidden shadow-xl border border-coffee-100 dark:border-coffee-700">
          
          {/* Contact Info & Map */}
          <div className="bg-coffee-900 text-coffee-100 p-10 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">Contact Information</h2>
              
              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4">
                  <MapPin size={24} className="text-coffee-400 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-white">Location</h3>
                    <p className="text-coffee-300">No. 45, Main Road, Whitefield<br />Bengaluru, KA 560066</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone size={24} className="text-coffee-400 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-white">Phone</h3>
                    <p className="text-coffee-300">+91 80 4123 4567</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Mail size={24} className="text-coffee-400 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-white">Email</h3>
                    <p className="text-coffee-300">hello@brewandbite.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock size={24} className="text-coffee-400 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-white">Hours</h3>
                    <p className="text-coffee-300">Mon - Fri: 7am - 9pm<br />Sat - Sun: 8am - 10pm</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Placeholder (Iframe) */}
            <div className="h-64 rounded-xl overflow-hidden shadow-inner relative group bg-coffee-800">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9731665671173!2d77.74712031520188!3d12.97354929085449!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae0e776e01a8ed%3A0x2863df7e51c8942b!2sWhitefield%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1683115456185!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="opacity-80 group-hover:opacity-100 transition-opacity"
              ></iframe>
            </div>
          </div>

          {/* Form */}
          <div className="p-10 lg:p-14">
            <h2 className="text-3xl font-bold text-coffee-900 dark:text-white mb-8">Send a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-coffee-700 dark:text-coffee-300 mb-2">Full Name</label>
                <input 
                  type="text" 
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-coffee-200 dark:border-coffee-700 focus:outline-none focus:ring-2 focus:ring-coffee-500 focus:border-transparent transition-all bg-coffee-50/50 dark:bg-coffee-900/50 dark:text-white"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-coffee-700 dark:text-coffee-300 mb-2">Email Address</label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-coffee-200 dark:border-coffee-700 focus:outline-none focus:ring-2 focus:ring-coffee-500 focus:border-transparent transition-all bg-coffee-50/50 dark:bg-coffee-900/50 dark:text-white"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-coffee-700 dark:text-coffee-300 mb-2">Your Message</label>
                <textarea 
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 rounded-xl border border-coffee-200 dark:border-coffee-700 focus:outline-none focus:ring-2 focus:ring-coffee-500 focus:border-transparent transition-all bg-coffee-50/50 dark:bg-coffee-900/50 dark:text-white resize-none"
                  placeholder="How can we help you today?"
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={status === 'sending'}
                className="w-full bg-coffee-600 text-white font-bold py-4 rounded-xl hover:bg-coffee-700 transition-all transform hover:-translate-y-1 shadow-lg disabled:opacity-70 disabled:transform-none"
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
          
        </div>
      </div>
    </div>
    </AnimatedPage>
  );
};

export default Contact;
