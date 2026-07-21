import { Link } from 'react-router-dom';
import { Search, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { itemCount } = useCart();

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 h-16 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-orange rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-orange/30">
            C
          </div>
          <h1 className="text-xl font-bold tracking-tight hidden sm:block text-brand-dark">
            Crave<span className="text-brand-orange">Dash</span>
          </h1>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link to="/search" className="hidden md:flex items-center text-gray-500 hover:text-brand-orange smooth-transition">
            <Search size={20} />
          </Link>
          
          <Link to="/cart" className="relative text-gray-700 hover:text-brand-orange smooth-transition">
            <ShoppingBag size={24} />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-brand-orange text-white text-xs font-bold h-5 w-5 rounded-full flex items-center justify-center shadow-sm">
                {itemCount}
              </span>
            )}
          </Link>
          
          <Link to="/profile" className="hidden md:flex items-center gap-2 text-gray-700 hover:text-brand-orange smooth-transition">
            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
              <User size={18} />
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
