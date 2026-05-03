import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/menu';

const MenuCard = ({ item }) => {
  const { addToCart } = useCart();
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-coffee-800/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl dark:shadow-none transition-all duration-300 border border-coffee-100 dark:border-coffee-800 group"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {item.popular && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
            Popular
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-coffee-900 dark:text-white group-hover:text-coffee-600 dark:group-hover:text-coffee-400 transition-colors">{item.name}</h3>
          <span className="text-lg font-bold text-coffee-600 dark:text-coffee-300 bg-coffee-50 dark:bg-coffee-900 px-2 py-1 rounded-lg">
            {formatPrice(item.price)}
          </span>
        </div>
        
        <p className="text-coffee-600 dark:text-coffee-400 text-sm mb-4 line-clamp-2">
          {item.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex gap-1 flex-wrap">
            {item.tags?.map((tag, idx) => (
              <span key={idx} className="text-xs text-coffee-500 dark:text-coffee-400 bg-coffee-50 dark:bg-coffee-900 px-2 py-1 rounded-md border border-coffee-100 dark:border-coffee-800">
                {tag}
              </span>
            ))}
          </div>
          
          <button 
            onClick={() => addToCart(item)}
            className="bg-gradient-to-r from-orange-500 to-rose-500 px-4 py-1.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:from-orange-600 hover:to-rose-600 active:scale-95 rounded-full"
          >
            Add +
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default MenuCard;
