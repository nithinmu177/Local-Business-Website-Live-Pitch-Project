import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import AnimatedPage from '../components/AnimatedPage';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/menu';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const serviceFee = cartItems.length ? 19 : 0;
  const deliveryFee = cartTotal >= 499 || cartItems.length === 0 ? 0 : 39;
  const taxes = Math.round(cartTotal * 0.05);
  const grandTotal = cartTotal + serviceFee + deliveryFee + taxes;

  return (
    <AnimatedPage>
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 py-10 dark:from-[#1f1614] dark:via-[#24151f] dark:to-[#22170d]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-serif text-xl italic text-orange-600">Almost there</p>
              <h1 className="text-4xl font-bold text-coffee-900 dark:text-white md:text-5xl">Your Cart</h1>
            </div>
            <Link to="/menu" className="text-sm font-bold text-orange-600 hover:text-orange-700">
              Add more items
            </Link>
          </div>

          {cartItems.length === 0 ? (
            <div className="rounded-2xl border border-orange-100 bg-white p-12 text-center shadow-sm dark:border-coffee-700 dark:bg-coffee-800">
              <ShoppingBag className="mx-auto mb-4 text-orange-500" size={56} />
              <h2 className="mb-2 text-2xl font-bold text-coffee-900 dark:text-white">Your cart is empty</h2>
              <p className="mb-8 text-coffee-600 dark:text-coffee-300">Pick something fresh from the menu and it will appear here.</p>
              <Link to="/menu" className="inline-flex rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-7 py-3 font-bold text-white shadow-lg">
                Browse Menu
              </Link>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm dark:border-coffee-700 dark:bg-coffee-800">
                    <img src={item.image} alt={item.name} className="h-28 w-28 rounded-xl object-cover" />
                    <div className="flex flex-1 flex-col justify-between gap-3">
                      <div className="flex justify-between gap-4">
                        <div>
                          <h2 className="text-lg font-bold text-coffee-900 dark:text-white">{item.name}</h2>
                          <p className="text-sm text-coffee-600 dark:text-coffee-300">{item.description}</p>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="h-10 rounded-lg p-2 text-rose-500 hover:bg-rose-50" aria-label={`Remove ${item.name}`}>
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 rounded-lg bg-orange-50 p-1 dark:bg-coffee-900">
                          <button onClick={() => updateQuantity(item.id, -1)} className="rounded-md p-2 hover:bg-white dark:text-white dark:hover:bg-coffee-700" aria-label="Decrease quantity">
                            <Minus size={16} />
                          </button>
                          <span className="w-8 text-center font-bold dark:text-white">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="rounded-md p-2 hover:bg-white dark:text-white dark:hover:bg-coffee-700" aria-label="Increase quantity">
                            <Plus size={16} />
                          </button>
                        </div>
                        <span className="text-xl font-bold text-coffee-900 dark:text-white">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <aside className="h-fit rounded-2xl border border-orange-100 bg-white p-6 shadow-sm dark:border-coffee-700 dark:bg-coffee-800">
                <h2 className="mb-5 text-2xl font-bold text-coffee-900 dark:text-white">Bill Details</h2>
                <div className="space-y-3 text-coffee-700 dark:text-coffee-200">
                  <div className="flex justify-between"><span>Item total</span><span>{formatPrice(cartTotal)}</span></div>
                  <div className="flex justify-between"><span>Delivery</span><span>{deliveryFee ? formatPrice(deliveryFee) : 'Free'}</span></div>
                  <div className="flex justify-between"><span>Service fee</span><span>{formatPrice(serviceFee)}</span></div>
                  <div className="flex justify-between"><span>Taxes</span><span>{formatPrice(taxes)}</span></div>
                </div>
                <div className="my-5 border-t border-orange-100 dark:border-coffee-700" />
                <div className="mb-6 flex justify-between text-xl font-bold text-coffee-900 dark:text-white">
                  <span>Total</span>
                  <span>{formatPrice(grandTotal)}</span>
                </div>
                <Link to="/order" className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 py-4 font-bold text-white shadow-lg">
                  Proceed to Order <ArrowRight size={18} />
                </Link>
              </aside>
            </div>
          )}
        </div>
      </div>
    </AnimatedPage>
  );
};

export default Cart;
