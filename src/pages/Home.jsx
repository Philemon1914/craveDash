import { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockRestaurants } from '../data/mockData';
import { Star, Clock, Truck, Search as SearchIcon, ChevronRight } from 'lucide-react';

export default function Home() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', 'Burger', 'Sushi', 'Pizza', 'Healthy', 'Dessert'];

  const filtered = mockRestaurants.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(search.toLowerCase()) || 
                          r.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = activeCategory === 'All' || r.tags.includes(activeCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="animate-in fade-in duration-700 pb-12">
      {/* Hero Section */}
      <section className="relative mt-2 mx-4 sm:mx-6 md:mx-8 mb-10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-brand-orange/20">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80" 
            alt="Food Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-orange/95 to-orange-500/80 backdrop-blur-[2px]"></div>
        </div>

        <div className="relative z-10 px-6 py-12 md:py-16 md:px-12 flex flex-col items-center text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-xs font-semibold tracking-wider mb-4 border border-white/30 backdrop-blur-md">
            FAST & FRESH
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Craving something?
          </h2>
          <p className="text-white/90 mb-8 max-w-md text-lg font-medium">
            Get your favorite meals delivered to your door in minutes.
          </p>
          
          <div className="relative w-full max-w-lg group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <SearchIcon size={22} className="text-gray-400 group-focus-within:text-brand-orange transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-4 py-4 rounded-2xl bg-white/95 backdrop-blur-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-white/40 shadow-xl transition-all duration-300 text-lg"
              placeholder="Search for restaurants, cuisines..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <div className="px-4 sm:px-6 md:px-8 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold text-gray-800 tracking-tight">Categories</h3>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-4 pt-1 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full whitespace-nowrap text-sm font-bold transition-all duration-300 transform active:scale-95 ${
                activeCategory === cat 
                  ? 'bg-brand-dark text-white shadow-lg shadow-gray-900/20 translate-y-[-2px]' 
                  : 'bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-900 shadow-sm border border-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Restaurant Grid */}
      <div className="px-4 sm:px-6 md:px-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800 tracking-tight">
            {activeCategory === 'All' ? 'Popular Near You' : `${activeCategory} Spots`}
          </h3>
          <button 
            onClick={() => { setSearch(''); setActiveCategory('All'); }}
            className="text-brand-orange font-semibold text-sm flex items-center hover:opacity-80 transition-opacity"
          >
            See all <ChevronRight size={16} />
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {filtered.map((restaurant, index) => (
            <Link 
              key={restaurant.id} 
              to={`/restaurant/${restaurant.id}`}
              className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 flex flex-col"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={restaurant.image} 
                  alt={restaurant.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-2xl text-sm font-bold flex items-center gap-1.5 shadow-lg text-gray-800">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  {restaurant.rating}
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h4 className="text-xl font-bold text-gray-900 mb-3">{restaurant.name}</h4>
                
                <div className="flex items-center gap-4 text-sm font-medium text-gray-500 mb-4">
                  <div className="flex items-center gap-1.5 bg-gray-50 px-2.5 py-1 rounded-lg">
                    <Clock size={16} className="text-brand-orange" />
                    <span>{restaurant.deliveryTime}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-gray-50 px-2.5 py-1 rounded-lg">
                    <Truck size={16} className="text-brand-orange" />
                    <span>{restaurant.fee}</span>
                  </div>
                </div>
                
                <div className="flex gap-2 flex-wrap mt-auto pt-4 border-t border-gray-100">
                  {restaurant.tags.map(tag => (
                    <span key={tag} className="text-xs bg-brand-light text-gray-600 px-3 py-1.5 rounded-xl font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {filtered.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm mt-4">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No spots found</h3>
            <p className="text-gray-500">We couldn't find any {search} places for "{activeCategory}".</p>
            <button 
              onClick={() => { setSearch(''); setActiveCategory('All'); }}
              className="mt-6 bg-brand-orange text-white px-6 py-2.5 rounded-full font-bold hover:bg-orange-600 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
