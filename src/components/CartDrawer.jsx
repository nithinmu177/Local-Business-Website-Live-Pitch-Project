import { useCart } from '../context/CartContext';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { formatPrice } from '../data/menu';

const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-coffee-900 shadow-2xl z-50 flex flex-col border-l border-coffee-100 dark:border-coffee-800"
          >
            {/* Header */}
            <div className="p-6 border-b border-coffee-100 dark:border-coffee-800 flex justify-between items-center bg-coffee-50 dark:bg-coffee-900/50">
              <h2 className="text-2xl font-bold flex items-center gap-2 text-coffee-900 dark:text-white">
                <ShoppingBag /> Your Cart
              </h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full hover:bg-coffee-200 dark:hover:bg-coffee-800 text-coffee-600 dark:text-coffee-300 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-coffee-400 dark:text-coffee-500 space-y-4">
                  <ShoppingBag size={64} className="opacity-50" />
                  <p className="text-xl font-medium">Your cart is empty</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="text-coffee-600 dark:text-coffee-400 hover:underline"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 bg-white dark:bg-coffee-800 p-4 rounded-2xl shadow-sm border border-coffee-50 dark:border-coffee-700">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl" />
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <h3 className="font-semibold text-coffee-900 dark:text-white line-clamp-1">{item.name}</h3>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          <X size={16} />
                        </button>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <span className="font-bold text-coffee-600 dark:text-coffee-300">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                        <div className="flex items-center gap-3 bg-coffee-50 dark:bg-coffee-900 rounded-lg p-1">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 hover:bg-white dark:hover:bg-coffee-700 rounded-md transition-colors dark:text-white"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="font-medium w-4 text-center dark:text-white">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 hover:bg-white dark:hover:bg-coffee-700 rounded-md transition-colors dark:text-white"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-coffee-100 dark:border-coffee-800 bg-coffee-50 dark:bg-coffee-900/50">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg text-coffee-600 dark:text-coffee-300">Subtotal</span>
                  <span className="text-2xl font-bold text-coffee-900 dark:text-white">
                    {formatPrice(cartTotal)}
                  </span>
                </div>
                <Link
                  to="/order"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white py-4 rounded-xl font-bold text-lg transition-all transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2"
                >
                  Checkout Now <ArrowRight size={20} />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// Quick arrow component
const ArrowRight = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
);

export default CartDrawer;
