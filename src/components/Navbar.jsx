import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Coffee, ShoppingBag, Moon, Sun, MapPin, Clock, Phone, ClipboardList } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Menu', path: '/menu' },
    { name: 'Cart', path: '/cart' },
    { name: 'Order', path: '/order' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="fixed w-full z-50 transition-all duration-300">
      {/* Top Bar */}
      <div className="bg-[#1a120f] text-[#cda476] text-xs py-2 hidden md:block border-b border-[#2a1d18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <MapPin size={14} />
              <span>24th Cross, Whitefield, Bengaluru</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={14} />
              <span>Mon - Sun: 8:00 AM - 10:00 PM</span>
            </div>
          </div>
          <div className="flex gap-6 items-center">
            <div className="flex items-center gap-2">
              <Phone size={14} />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex gap-3 text-white/80">
              <a href="#" className="hover:text-white">FB</a>
              <a href="#" className="hover:text-white">IG</a>
              <a href="#" className="hover:text-white">X</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`w-full transition-all duration-300 ${scrolled ? 'bg-[#1a120f]/95 backdrop-blur-md shadow-lg py-3' : 'bg-[#1a120f]/80 py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <Coffee size={36} className="text-[#cda476]" strokeWidth={1.5} />
              <div className="flex flex-col -gap-1">
                <span className="font-serif text-2xl font-bold text-white tracking-wide">
                  BrewHub
                </span>
                <span className="text-[10px] tracking-[0.2em] text-white/80 uppercase ml-1">Café</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-all duration-300 hover:text-[#cda476] ${
                    location.pathname === link.path ? 'text-[#cda476]' : 'text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="flex items-center gap-3 pl-4 border-l border-[#3a2820]">
                <Link
                  to="/order"
                  className="relative p-2.5 rounded-lg text-white hover:bg-white/10 hover:text-[#cda476] transition-all"
                  aria-label="Order status"
                  title="Order status"
                >
                  <ClipboardList size={21} />
                </Link>
                <button
                  onClick={() => setIsCartOpen(true)}
                  className="relative p-2.5 rounded-lg text-white hover:bg-white/10 hover:text-[#cda476] transition-all"
                  aria-label="Open cart"
                  title="Open cart"
                >
                  <ShoppingBag size={21} />
                  {cartCount > 0 && (
                    <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-rose-500 px-1.5 text-center text-xs font-bold text-white">
                      {cartCount}
                    </span>
                  )}
                </button>
                <button
                  onClick={toggleTheme}
                  className="relative p-2.5 rounded-lg text-white hover:bg-white/10 hover:text-[#cda476] transition-all"
                  aria-label="Toggle color theme"
                  title="Toggle color theme"
                >
                  {theme === 'dark' ? <Sun size={21} /> : <Moon size={21} />}
                </button>
                <Link
                  to="/contact"
                  className="bg-transparent border border-white text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-white hover:text-[#1a120f] transition-all"
                >
                  Book a Table
                </Link>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-4">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white hover:text-[#cda476] focus:outline-none p-2"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <div className={`md:hidden absolute w-full bg-[#1a120f] shadow-lg transition-all duration-300 origin-top ${isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 h-0 overflow-hidden'}`}>
          <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col border-t border-[#3a2820]">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-md text-base font-medium ${
                  location.pathname === link.path ? 'text-[#cda476]' : 'text-white hover:text-[#cda476]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center mt-4 border border-white text-white px-5 py-3 rounded-lg font-medium hover:bg-white hover:text-[#1a120f] transition-colors"
            >
              Book a Table
            </Link>
            <button
              onClick={() => {
                setIsCartOpen(true);
                setIsOpen(false);
              }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-orange-500 to-rose-500 px-5 py-3 font-bold text-white transition-colors"
            >
              <ShoppingBag size={18} />
              Cart {cartCount > 0 ? `(${cartCount})` : ''}
            </button>
            <button
              onClick={toggleTheme}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-white/30 px-5 py-3 font-bold text-white transition-colors"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              Theme
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
