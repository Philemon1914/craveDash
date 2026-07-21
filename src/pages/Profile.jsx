import { User, MapPin, CreditCard, Clock, Settings, LogOut } from 'lucide-react';

export default function Profile() {
  return (
    <div className="animate-in fade-in duration-300 p-4 md:p-6 pb-24">
      <div className="flex items-center gap-4 mb-8 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <div className="w-20 h-20 bg-brand-orange text-white rounded-full flex items-center justify-center text-3xl font-bold shadow-lg shadow-brand-orange/30">
          JD
        </div>
        <div>
          <h2 className="text-2xl font-bold text-brand-dark">John Doe</h2>
          <p className="text-gray-500">john.doe@example.com</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <MenuItem icon={Clock} label="Order History" />
          <MenuItem icon={MapPin} label="Delivery Addresses" />
          <MenuItem icon={CreditCard} label="Payment Methods" />
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <MenuItem icon={Settings} label="Settings" />
          <MenuItem icon={User} label="Help & Support" />
        </div>

        <button 
          onClick={() => alert('Log out feature coming in Phase 2!')}
          className="w-full bg-white text-red-500 p-4 flex items-center justify-center gap-2 font-bold rounded-3xl shadow-sm border border-gray-100 mt-6 active:scale-95 smooth-transition hover:bg-red-50"
        >
          <LogOut size={20} />
          Log Out
        </button>
      </div>
    </div>
  );
}

function MenuItem({ icon: Icon, label }) {
  return (
    <button 
      onClick={() => alert(`${label} feature coming in Phase 2!`)}
      className="w-full flex items-center justify-between p-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 smooth-transition group"
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-brand-light rounded-xl flex items-center justify-center text-gray-500 group-hover:text-brand-orange group-hover:bg-orange-50 smooth-transition">
          <Icon size={20} />
        </div>
        <span className="font-medium text-gray-700">{label}</span>
      </div>
      <div className="text-gray-400">›</div>
    </button>
  );
}
