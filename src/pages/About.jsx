import { motion } from 'framer-motion';
import { Coffee, Heart, Users, MapPin } from 'lucide-react';
import AnimatedPage from '../components/AnimatedPage';

const About = () => {
  return (
    <AnimatedPage>
      <div className="bg-coffee-50 dark:bg-[#1f1614] min-h-screen py-10 transition-colors duration-300">
      {/* Header */}
      <div className="bg-coffee-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop" alt="Coffee beans" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-coffee-200 text-xl max-w-2xl mx-auto"
          >
            Brewing community, one cup at a time since 2020.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-coffee-900 dark:text-white">A Dream Turned Reality</h2>
            <p className="text-coffee-700 dark:text-coffee-300 text-lg leading-relaxed">
              Brew & Bite started with a simple idea: Whitefield needed a place that wasn't just a coffee shop, but a community hub. A place where the coffee is crafted with precision, the food is made with love, and every customer is treated like family.
            </p>
            <p className="text-coffee-700 dark:text-coffee-300 text-lg leading-relaxed">
              Our founder, having trained in some of the finest cafes in Melbourne, brought back a passion for artisan coffee culture. We believe in fair trade, local sourcing, and creating a space that feels like your second home.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <img src="https://images.unsplash.com/photo-1511920170033-f8396924c648?q=80&w=600&auto=format&fit=crop" alt="Cafe Interior" className="rounded-2xl w-full h-64 object-cover mt-8 shadow-lg" />
            <img src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=600&auto=format&fit=crop" alt="Pouring coffee" className="rounded-2xl w-full h-64 object-cover shadow-lg" />
          </motion.div>
        </div>

        {/* Core Values */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-coffee-900 dark:text-white mb-4">Our Core Values</h2>
          <p className="text-coffee-600 dark:text-coffee-400 max-w-2xl mx-auto text-lg">What drives us every single day.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <Coffee size={32} />, title: "Quality First", desc: "We never compromise on our beans. Only 100% Arabica, ethically sourced." },
            { icon: <Heart size={32} />, title: "Made with Love", desc: "Every pastry is baked fresh daily by our in-house artisanal bakers." },
            { icon: <Users size={32} />, title: "Community", desc: "A welcoming space for everyone to work, connect, and relax." },
            { icon: <MapPin size={32} />, title: "Local", desc: "Supporting local farmers and businesses in our supply chain." },
          ].map((val, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-coffee-800/80 p-8 rounded-2xl shadow-sm border border-coffee-100 dark:border-coffee-700 text-center hover:shadow-md transition-shadow backdrop-blur-sm"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-coffee-100 dark:bg-coffee-900/80 text-coffee-600 dark:text-coffee-300 mb-6">
                {val.icon}
              </div>
              <h3 className="text-xl font-bold text-coffee-900 dark:text-white mb-3">{val.title}</h3>
              <p className="text-coffee-600 dark:text-coffee-400">{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
    </AnimatedPage>
  );
};

export default About;
