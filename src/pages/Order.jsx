import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CheckCircle2, Clock, CreditCard, Home, MapPin, ShoppingBag } from 'lucide-react';
import AnimatedPage from '../components/AnimatedPage';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/menu';
import { api } from '../services/api';

const Order = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [placedOrder, setPlacedOrder] = useState(null);
  const [status, setStatus] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    instructions: '',
    payment: 'UPI',
    upiReference: '',
    fulfillment: 'Delivery',
  });

  const serviceFee = cartItems.length ? 19 : 0;
  const deliveryFee = formData.fulfillment === 'Delivery' && cartTotal < 499 && cartItems.length ? 39 : 0;
  const taxes = Math.round(cartTotal * 0.05);
  const grandTotal = cartTotal + serviceFee + deliveryFee + taxes;

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const placeOrder = async (event) => {
    event.preventDefault();
    if (!cartItems.length) {
      toast.error('Please add items to your cart first.');
      return;
    }

    setStatus('placing');
    try {
      const order = await api.createOrder({
        items: cartItems,
        customer: formData,
      });

      localStorage.setItem('lastOrder', JSON.stringify(order));
      setPlacedOrder(order);
      clearCart();
      toast.success('Order placed successfully!');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setStatus(null);
    }
  };

  return (
    <AnimatedPage>
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50 py-10 dark:from-[#1f1614] dark:via-[#24151f] dark:to-[#22170d]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          {placedOrder ? (
            <div className="mx-auto max-w-2xl rounded-2xl border border-green-100 bg-white p-10 text-center shadow-sm dark:border-coffee-700 dark:bg-coffee-800">
              <CheckCircle2 className="mx-auto mb-5 text-green-500" size={64} />
              <p className="font-serif text-xl italic text-orange-600">Thank you</p>
              <h1 className="mb-3 text-4xl font-bold text-coffee-900 dark:text-white">Order Confirmed</h1>
              <p className="mb-6 text-coffee-600 dark:text-coffee-300">
                Order #{placedOrder.id} is being prepared. Estimated time: {placedOrder.eta}.
              </p>
              <div className="mb-8 rounded-xl bg-orange-50 p-5 text-left dark:bg-coffee-900">
                <div className="flex justify-between font-bold text-coffee-900 dark:text-white">
                  <span>Total paid</span>
                  <span>{formatPrice(placedOrder.totals?.grandTotal || placedOrder.total || grandTotal)}</span>
                </div>
                <p className="mt-2 text-sm text-coffee-600 dark:text-coffee-300">
                  Payment method: {placedOrder.customer.payment}
                </p>
              </div>
              <Link to="/menu" className="inline-flex rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-7 py-3 font-bold text-white shadow-lg">
                Order Again
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-10">
                <p className="font-serif text-xl italic text-orange-600">Checkout</p>
                <h1 className="text-4xl font-bold text-coffee-900 dark:text-white md:text-5xl">Place Your Order</h1>
              </div>

              <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
                <form onSubmit={placeOrder} className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm dark:border-coffee-700 dark:bg-coffee-800 md:p-8">
                  <div className="mb-8 grid gap-3 sm:grid-cols-2">
                    {['Delivery', 'Takeaway'].map((option) => (
                      <label key={option} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${formData.fulfillment === option ? 'border-orange-500 bg-orange-50 dark:bg-coffee-900' : 'border-orange-100 dark:border-coffee-700'}`}>
                        <input type="radio" name="fulfillment" value={option} checked={formData.fulfillment === option} onChange={handleChange} />
                        {option === 'Delivery' ? <Home size={20} /> : <ShoppingBag size={20} />}
                        <span className="font-bold dark:text-white">{option}</span>
                      </label>
                    ))}
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-bold text-coffee-700 dark:text-coffee-300">Full Name</label>
                      <input name="name" value={formData.name} onChange={handleChange} required className="w-full rounded-xl border border-orange-100 bg-orange-50/50 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400 dark:border-coffee-700 dark:bg-coffee-900 dark:text-white" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-bold text-coffee-700 dark:text-coffee-300">Phone Number</label>
                      <input name="phone" value={formData.phone} onChange={handleChange} required className="w-full rounded-xl border border-orange-100 bg-orange-50/50 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400 dark:border-coffee-700 dark:bg-coffee-900 dark:text-white" placeholder="+91 98765 43210" />
                    </div>
                  </div>

                  {formData.fulfillment === 'Delivery' && (
                    <div className="mt-5">
                      <label className="mb-2 block text-sm font-bold text-coffee-700 dark:text-coffee-300">Delivery Address</label>
                      <textarea name="address" value={formData.address} onChange={handleChange} required rows="3" className="w-full resize-none rounded-xl border border-orange-100 bg-orange-50/50 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400 dark:border-coffee-700 dark:bg-coffee-900 dark:text-white" placeholder="Flat, building, street, landmark" />
                    </div>
                  )}

                  <div className="mt-5">
                    <label className="mb-2 block text-sm font-bold text-coffee-700 dark:text-coffee-300">Special Instructions</label>
                    <input name="instructions" value={formData.instructions} onChange={handleChange} className="w-full rounded-xl border border-orange-100 bg-orange-50/50 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400 dark:border-coffee-700 dark:bg-coffee-900 dark:text-white" placeholder="Less sugar, extra hot, no onions..." />
                  </div>

                  <div className="mt-8">
                    <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-coffee-900 dark:text-white"><CreditCard size={22} /> Payment</h2>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {['UPI', 'Card', 'Cash'].map((method) => (
                        <label key={method} className={`cursor-pointer rounded-xl border p-4 text-center font-bold ${formData.payment === method ? 'border-orange-500 bg-orange-50 text-orange-700 dark:bg-coffee-900 dark:text-orange-200' : 'border-orange-100 text-coffee-700 dark:border-coffee-700 dark:text-coffee-200'}`}>
                          <input className="sr-only" type="radio" name="payment" value={method} checked={formData.payment === method} onChange={handleChange} />
                          {method}
                        </label>
                      ))}
                    </div>

                    {formData.payment === 'UPI' && (
                      <div className="mt-5 grid gap-5 rounded-xl border border-orange-100 bg-orange-50/60 p-4 dark:border-coffee-700 dark:bg-coffee-900 md:grid-cols-[220px_1fr]">
                        <div className="rounded-lg bg-black p-3">
                          <img src="/upi-qr.png" alt="PhonePe UPI QR code" className="w-full rounded-md" />
                        </div>
                        <div className="flex flex-col justify-center">
                          <p className="text-sm font-bold uppercase tracking-wide text-orange-600 dark:text-orange-200">UPI Payment</p>
                          <h3 className="mt-1 text-2xl font-bold text-coffee-900 dark:text-white">Scan and pay {formatPrice(grandTotal)}</h3>
                          <p className="mt-2 text-sm text-coffee-600 dark:text-coffee-300">
                            Use PhonePe or any UPI app. After payment, add the transaction ID below so the cafe can verify it with your order.
                          </p>
                          <input
                            name="upiReference"
                            value={formData.upiReference}
                            onChange={handleChange}
                            className="mt-4 w-full rounded-xl border border-orange-100 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400 dark:border-coffee-700 dark:bg-coffee-800 dark:text-white"
                            placeholder="UPI transaction ID optional"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <button disabled={status === 'placing'} className="mt-8 w-full rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 py-4 text-lg font-bold text-white shadow-lg disabled:opacity-70">
                    {status === 'placing' ? 'Placing Order...' : 'Place Order'}
                  </button>
                </form>

                <aside className="h-fit rounded-2xl border border-orange-100 bg-white p-6 shadow-sm dark:border-coffee-700 dark:bg-coffee-800">
                  <h2 className="mb-5 text-2xl font-bold text-coffee-900 dark:text-white">Order Summary</h2>
                  {cartItems.length === 0 ? (
                    <div className="rounded-xl bg-orange-50 p-5 text-center dark:bg-coffee-900">
                      <ShoppingBag className="mx-auto mb-3 text-orange-500" />
                      <p className="mb-4 text-coffee-600 dark:text-coffee-300">No items in cart yet.</p>
                      <Link to="/menu" className="font-bold text-orange-600">Browse menu</Link>
                    </div>
                  ) : (
                    <>
                      <div className="mb-5 space-y-4">
                        {cartItems.map((item) => (
                          <div key={item.id} className="flex gap-3">
                            <img src={item.image} alt={item.name} className="h-16 w-16 rounded-lg object-cover" />
                            <div className="flex-1">
                              <p className="font-bold text-coffee-900 dark:text-white">{item.name}</p>
                              <p className="text-sm text-coffee-500 dark:text-coffee-300">Qty {item.quantity}</p>
                            </div>
                            <span className="font-bold text-coffee-900 dark:text-white">{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="space-y-3 text-coffee-700 dark:text-coffee-200">
                        <div className="flex justify-between"><span>Items</span><span>{formatPrice(cartTotal)}</span></div>
                        <div className="flex justify-between"><span>Delivery</span><span>{deliveryFee ? formatPrice(deliveryFee) : 'Free'}</span></div>
                        <div className="flex justify-between"><span>Service fee</span><span>{formatPrice(serviceFee)}</span></div>
                        <div className="flex justify-between"><span>Taxes</span><span>{formatPrice(taxes)}</span></div>
                      </div>
                      <div className="my-5 border-t border-orange-100 dark:border-coffee-700" />
                      <div className="flex justify-between text-xl font-bold text-coffee-900 dark:text-white">
                        <span>Total</span>
                        <span>{formatPrice(grandTotal)}</span>
                      </div>
                      <p className="mt-5 flex items-center gap-2 rounded-xl bg-green-50 p-3 text-sm font-medium text-green-700">
                        <Clock size={16} /> Estimated time: {formData.fulfillment === 'Delivery' ? '25-35 min' : '15-20 min'}
                      </p>
                      <p className="mt-3 flex items-center gap-2 text-sm text-coffee-500 dark:text-coffee-300">
                        <MapPin size={16} /> BrewHub Cafe, Whitefield
                      </p>
                    </>
                  )}
                </aside>
              </div>
            </>
          )}
        </div>
      </div>
    </AnimatedPage>
  );
};

export default Order;
