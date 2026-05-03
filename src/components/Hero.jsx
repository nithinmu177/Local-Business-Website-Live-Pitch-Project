import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, MapPin, Star } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative -mt-28 flex min-h-[92vh] items-center justify-center overflow-hidden bg-[#1a120f]">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop"
          alt="Cafe interior"
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-orange-900/20" />
      </div>

      <div className="relative z-10 mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-4 block font-serif text-xl italic text-[#cda476] md:text-2xl">
              Great Coffee, Good Food, Better Mood
            </span>
            <h1 className="mb-6 font-serif text-5xl font-bold leading-tight text-white md:text-7xl">
              Welcome to <br />
              BrewHub Cafe
            </h1>
            <p className="mb-10 max-w-lg text-lg leading-relaxed text-gray-200 md:text-xl">
              Hot coffee, fresh bakes, colourful coolers, and all-day cafe plates delivered across Whitefield.
            </p>

            <div className="mb-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-white/15 bg-white/12 px-4 py-3 text-white backdrop-blur-md">
                <div className="flex items-center gap-2 text-sm text-amber-300">
                  <Star size={16} fill="currentColor" /> 4.8 rating
                </div>
                <p className="mt-1 text-xs text-white/75">1,200+ local orders</p>
              </div>
              <div className="rounded-lg border border-white/15 bg-white/12 px-4 py-3 text-white backdrop-blur-md">
                <div className="flex items-center gap-2 text-sm text-amber-300">
                  <Clock size={16} /> 25-35 min
                </div>
                <p className="mt-1 text-xs text-white/75">Delivery estimate</p>
              </div>
              <div className="rounded-lg border border-white/15 bg-white/12 px-4 py-3 text-white backdrop-blur-md">
                <div className="flex items-center gap-2 text-sm text-amber-300">
                  <MapPin size={16} /> Whitefield
                </div>
                <p className="mt-1 text-xs text-white/75">Open until 10 PM</p>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="/menu"
                className="rounded-lg bg-gradient-to-r from-orange-500 to-rose-500 px-8 py-4 text-center text-lg font-bold text-white shadow-lg transition-all duration-300 hover:from-orange-600 hover:to-rose-600"
              >
                Order Online
              </Link>
              <Link
                to="/contact"
                className="rounded-lg border border-white bg-transparent px-8 py-4 text-center text-lg font-medium text-white transition-all duration-300 hover:bg-white hover:text-[#1a120f]"
              >
                Book a Table
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
