import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import MenuCard from '../components/MenuCard';
import AnimatedPage from '../components/AnimatedPage';
import { menuData } from '../data/menu';
import { api } from '../services/api';

const Menu = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [items, setItems] = useState(menuData);

  useEffect(() => {
    let isMounted = true;

    api.getMenu()
      .then((menu) => {
        if (isMounted) setItems(menu);
      })
      .catch(() => {
        if (isMounted) setItems(menuData);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const categories = ['All', ...new Set(items.map((item) => item.category))];

  const filteredMenu =
    activeFilter === 'All'
      ? items
      : items.filter((item) => item.category === activeFilter);

  return (
    <AnimatedPage>
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50 py-10 transition-colors duration-300 dark:from-[#1f1614] dark:via-[#24151f] dark:to-[#22170d]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 text-4xl font-bold text-coffee-900 dark:text-white md:text-5xl"
            >
              Order Fresh From Our Menu
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mx-auto max-w-2xl text-lg text-coffee-600 dark:text-coffee-300"
            >
              Cafe favourites, fresh bakes, colourful coolers, and quick meals made for dine-in, takeaway, or delivery.
            </motion.p>
          </div>

          <div className="mb-12 flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`rounded-full px-6 py-2.5 font-medium transition-all duration-300 ${
                  activeFilter === category
                    ? 'scale-105 bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md'
                    : 'border border-coffee-200 bg-white text-coffee-700 hover:border-orange-500 hover:text-orange-600 dark:border-coffee-700 dark:bg-coffee-800 dark:text-coffee-300 dark:hover:border-orange-400 dark:hover:text-orange-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredMenu.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </motion.div>

          {filteredMenu.length === 0 && (
            <div className="py-20 text-center text-coffee-500">No items found for this category.</div>
          )}
        </div>
      </div>
    </AnimatedPage>
  );
};

export default Menu;
