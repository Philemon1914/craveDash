import { useParams, useNavigate } from 'react-router-dom';
import { mockRestaurants } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { ArrowLeft, Star, Clock, Truck, Plus } from 'lucide-react';

export default function RestaurantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const restaurant = mockRestaurants.find(r => r.id === id);

  if (!restaurant) {
    return <div className="p-8 text-center">Restaurant not found</div>;
  }

  return (
    <div className="animate-in slide-in-from-right-4 duration-300 pb-12">
      {/* Header Image */}
      <div className="relative h-64 md:h-80 w-full">
        <img 
          src={restaurant.image} 
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 smooth-transition"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="absolute bottom-6 left-6 right-6 text-white">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">{restaurant.name}</h1>
          <div className="flex items-center gap-4 text-sm font-medium">
            <div className="flex items-center gap-1 bg-white/20 backdrop-blur px-2 py-1 rounded-lg">
              <Star size={16} className="text-yellow-400 fill-yellow-400" />
              <span>{restaurant.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={16} />
              <span>{restaurant.deliveryTime}</span>
            </div>
            <div className="flex items-center gap-1">
              <Truck size={16} />
              <span>{restaurant.fee} delivery</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-6 max-w-3xl mx-auto -mt-6 relative z-10 bg-brand-light rounded-t-3xl">
        <h2 className="text-2xl font-bold mb-6">Menu</h2>
        
        <div className="space-y-4">
          {restaurant.menu.map(item => (
            <div 
              key={item.id} 
              className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-4 items-center group hover:shadow-md smooth-transition"
            >
              <div className="flex-1">
                <h3 className="font-bold text-lg">{item.name}</h3>
                <p className="text-gray-500 text-sm mb-2 line-clamp-2">{item.description}</p>
                <div className="font-bold text-brand-orange">${item.price.toFixed(2)}</div>
              </div>
              
              <div className="relative">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-xl"
                />
                <button 
                  onClick={() => addToCart({ ...item, restaurantId: restaurant.id, restaurantName: restaurant.name })}
                  className="absolute -bottom-2 -right-2 w-8 h-8 bg-brand-dark text-white rounded-full flex items-center justify-center shadow-lg hover:bg-brand-orange hover:scale-110 active:scale-95 smooth-transition"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
