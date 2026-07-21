import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';

import Home from './pages/Home';
import RestaurantDetail from './pages/RestaurantDetail';
import Cart from './pages/Cart';
import Profile from './pages/Profile';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-brand-light font-sans selection:bg-brand-orange/20">
          <Navbar />

          <main className="max-w-4xl mx-auto pb-24 md:pb-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<div className="p-4">Search coming soon</div>} />
              <Route path="/restaurant/:id" element={<RestaurantDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
          
          <BottomNav />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
