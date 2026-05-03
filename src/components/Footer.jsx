import { Link } from 'react-router-dom';
import { Coffee, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-coffee-900 text-coffee-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-white p-1.5 rounded-lg text-coffee-900">
                <Coffee size={24} />
              </div>
              <span className="font-bold text-2xl text-white tracking-tight">Brew & Bite</span>
            </Link>
            <p className="text-coffee-300 text-sm leading-relaxed max-w-xs">
              Your local neighborhood spot for artisan coffee, fresh pastries, and wholesome meals crafted with love.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-coffee-800 flex items-center justify-center hover:bg-coffee-600 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-coffee-800 flex items-center justify-center hover:bg-coffee-600 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-coffee-800 flex items-center justify-center hover:bg-coffee-600 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Our Menu', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' our ', '').replace(' us', '').replace(' ', '')}`} 
                    className="text-coffee-300 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-coffee-600 group-hover:bg-coffee-400 transition-colors"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-coffee-300">
                <MapPin size={20} className="text-coffee-500 shrink-0 mt-0.5" />
                <span>No. 45, Main Road, Whitefield<br />Bengaluru, KA 560066</span>
              </li>
              <li className="flex items-center gap-3 text-coffee-300">
                <Phone size={20} className="text-coffee-500 shrink-0" />
                <span>+91 80 4123 4567</span>
              </li>
              <li className="flex items-center gap-3 text-coffee-300">
                <Mail size={20} className="text-coffee-500 shrink-0" />
                <span>hello@brewandbite.com</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">Opening Hours</h3>
            <ul className="space-y-3 text-coffee-300">
              <li className="flex justify-between border-b border-coffee-800 pb-2">
                <span>Mon - Fri</span>
                <span className="text-white">7:00 AM - 9:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-coffee-800 pb-2">
                <span>Saturday</span>
                <span className="text-white">8:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between pb-2">
                <span>Sunday</span>
                <span className="text-white">8:00 AM - 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-coffee-800 pt-8 mt-4 text-center md:flex md:justify-between items-center text-sm text-coffee-400">
          <p>&copy; {new Date().getFullYear()} Brew & Bite. All rights reserved.</p>
          <div className="flex justify-center gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
