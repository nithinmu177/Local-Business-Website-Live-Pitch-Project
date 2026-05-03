import { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import MenuCard from '../components/MenuCard';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Coffee, Leaf, Armchair, Heart } from 'lucide-react';
import AnimatedPage from '../components/AnimatedPage';
import { popularItems as fallbackPopularItems } from '../data/menu';
import { api } from '../services/api';

const testimonials = [
  {
    name: "Sarah Jenkins",
    text: "The best coffee in Whitefield, hands down! The atmosphere is perfect for working or catching up with friends.",
    rating: 5
  },
  {
    name: "Rahul M.",
    text: "Their avocado toast and flat white is my weekend ritual. Super friendly staff and amazing vibes.",
    rating: 5
  },
  {
    name: "Priya Sharma",
    text: "Love the aesthetic and the pastries are always fresh. Highly recommend the caramel macchiato!",
    rating: 4
  }
];

const Home = () => {
  const [popularItems, setPopularItems] = useState(fallbackPopularItems);

  useEffect(() => {
    let isMounted = true;

    api.getPopularMenu()
      .then((items) => {
        if (isMounted) setPopularItems(items);
      })
      .catch(() => {
        if (isMounted) setPopularItems(fallbackPopularItems);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <AnimatedPage>
      <div className="bg-gradient-to-br from-orange-50 via-white to-rose-50 transition-colors duration-300 dark:from-[#1f1614] dark:via-[#24151f] dark:to-[#22170d]">
      <Hero />

      {/* Highlights Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <span className="text-[#cda476] font-serif italic text-xl mb-3 block">
          Our Highlights
        </span>
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#2a1d18] dark:text-white mb-6">
          Why Choose BrewHub Café?
        </h2>
        <div className="flex justify-center mb-16">
          <div className="w-16 h-px bg-[#cda476] mt-3 mr-4"></div>
          <Coffee size={24} className="text-[#8c6b60]" />
          <div className="w-16 h-px bg-[#cda476] mt-3 ml-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-[#f4e8d8] flex items-center justify-center mb-6 text-[#b88645] shadow-sm">
              <Coffee size={32} />
            </div>
            <h3 className="text-xl font-serif font-bold text-[#2a1d18] dark:text-white mb-3">Quality Coffee</h3>
            <p className="text-gray-600 dark:text-gray-400">We serve 100% premium coffee beans.</p>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-[#f4e8d8] flex items-center justify-center mb-6 text-[#b88645] shadow-sm">
              <Leaf size={32} />
            </div>
            <h3 className="text-xl font-serif font-bold text-[#2a1d18] dark:text-white mb-3">Fresh Ingredients</h3>
            <p className="text-gray-600 dark:text-gray-400">All our dishes are made with fresh and healthy ingredients.</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-[#f4e8d8] flex items-center justify-center mb-6 text-[#b88645] shadow-sm">
              <Armchair size={32} />
            </div>
            <h3 className="text-xl font-serif font-bold text-[#2a1d18] dark:text-white mb-3">Cozy Ambience</h3>
            <p className="text-gray-600 dark:text-gray-400">A perfect place to relax, work or catch up with friends.</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-[#f4e8d8] flex items-center justify-center mb-6 text-[#b88645] shadow-sm">
              <Heart size={32} />
            </div>
            <h3 className="text-xl font-serif font-bold text-[#2a1d18] dark:text-white mb-3">Friendly Service</h3>
            <p className="text-gray-600 dark:text-gray-400">Our staff makes sure you feel at home.</p>
          </div>
        </div>
      </section>

      {/* Popular Items Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-coffee-900 dark:text-white mb-4">Our Popular Picks</h2>
            <p className="text-coffee-600 dark:text-coffee-400 max-w-2xl text-lg">
              Discover the favorites that keep our customers coming back for more. 
              Crafted with love and the finest ingredients.
            </p>
          </div>
          <Link to="/menu" className="hidden md:flex items-center text-coffee-600 dark:text-coffee-400 font-semibold hover:text-coffee-800 dark:hover:text-white transition-colors group">
            View Full Menu 
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <Link to="/menu" className="inline-flex items-center justify-center bg-coffee-100 dark:bg-coffee-800 text-coffee-800 dark:text-white px-6 py-3 rounded-full font-semibold hover:bg-coffee-200 dark:hover:bg-coffee-700 transition-colors">
            View Full Menu
          </Link>
        </div>
      </section>

      {/* Features/About Snippet */}
      <section className="py-20 bg-white dark:bg-coffee-900/40 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-coffee-200 rounded-3xl transform -rotate-3 scale-105"></div>
              <img 
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop" 
                alt="Barista making coffee" 
                className="relative rounded-3xl shadow-xl w-full object-cover h-[500px]"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-coffee-900 dark:text-white mb-6">
                Artisan Coffee, <br/> Crafted For You.
              </h2>
              <p className="text-coffee-600 dark:text-coffee-300 text-lg mb-6 leading-relaxed">
                Since 2020, BrewHub Cafe has been Whitefield's favorite corner for exceptional coffee and delightful conversations. We source our beans ethically from local farmers and roast them to perfection.
              </p>
              <p className="text-coffee-600 dark:text-coffee-300 text-lg mb-8 leading-relaxed">
                Whether you're looking for a quiet place to work, or a warm spot to catch up with friends, our doors are always open.
              </p>
              <Link to="/about" className="inline-flex items-center text-white bg-coffee-800 dark:bg-coffee-600 px-8 py-3.5 rounded-full font-semibold hover:bg-coffee-900 dark:hover:bg-coffee-500 transition-colors shadow-lg">
                Read Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:bg-[#1f1614] relative overflow-hidden transition-colors duration-300">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-coffee-200 dark:bg-coffee-800/50 opacity-50 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-coffee-300 dark:bg-coffee-700/50 opacity-30 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-coffee-900 dark:text-white mb-4">What Our Customers Say</h2>
            <p className="text-coffee-600 dark:text-coffee-400 text-lg">
              Don't just take our word for it. Here's what the community thinks about BrewHub Cafe.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white dark:bg-coffee-800/80 p-8 rounded-2xl shadow-sm border border-coffee-100 dark:border-coffee-700 relative backdrop-blur-sm"
              >
                <div className="text-coffee-300 dark:text-coffee-600 mb-4">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
                <p className="text-coffee-700 dark:text-coffee-200 mb-6 italic leading-relaxed">"{t.text}"</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="font-bold text-coffee-900 dark:text-white">{t.name}</span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className={i < t.rating ? "text-yellow-400 fill-current" : "text-gray-300 dark:text-coffee-600"} />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 via-rose-600 to-amber-600 dark:from-coffee-900 dark:via-[#3b1724] dark:to-coffee-950">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready for your coffee break?</h2>
          <p className="text-coffee-200 dark:text-coffee-300 text-lg md:text-xl mb-10">
            Order online and skip the line, or reserve a table for your next meeting.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/menu" className="bg-white text-coffee-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-coffee-50 transition-colors shadow-xl">
              Order Online
            </Link>
            <Link to="/contact" className="bg-coffee-600 border border-coffee-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-coffee-700 transition-colors">
              Find Us
            </Link>
          </div>
        </div>
      </section>
    </div>
    </AnimatedPage>
  );
};

export default Home;
