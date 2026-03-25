import { Link } from 'react-router-dom';
import { PlusCircle, List, Calculator, Droplets, Home as HomeIcon } from 'lucide-react';
import { useStore } from '../store';
import { format } from 'date-fns';

export function Home() {
  const { records, houses } = useStore();
  
  const today = format(new Date(), 'yyyy-MM-dd');
  const currentMonth = format(new Date(), 'yyyy-MM');
  
  const todayRecords = records.filter(r => r.date === today);
  const monthRecords = records.filter(r => r.date.startsWith(currentMonth));
  
  const todayTotal = todayRecords.reduce((sum, r) => sum + r.milkQuantity, 0);
  const monthTotal = monthRecords.reduce((sum, r) => sum + r.milkQuantity, 0);

  return (
    <div className="space-y-6 pb-4">
      <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="flex items-center justify-between mb-5 relative z-10">
          <h2 className="text-lg font-bold text-slate-800 tracking-tight">Today's Summary</h2>
          <span className="text-xs font-medium px-3 py-1 bg-slate-100 text-slate-600 rounded-full">{format(new Date(), 'MMM dd, yyyy')}</span>
        </div>
        <div className="flex items-center space-x-5 relative z-10">
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-4 rounded-2xl shadow-inner">
            <Droplets className="text-blue-600" size={32} strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-4xl font-black text-slate-900 tracking-tight">{todayTotal.toFixed(1)} <span className="text-lg text-slate-400 font-semibold">Liters</span></p>
            <p className="text-sm text-slate-500 font-medium mt-1">Collected from {todayRecords.length} houses</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl p-6 shadow-lg shadow-emerald-500/20 border-none relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <h2 className="text-sm font-semibold text-emerald-50 mb-1 tracking-wide uppercase">This Month's Total</h2>
        <p className="text-3xl font-black text-white tracking-tight">{monthTotal.toFixed(1)} <span className="text-xl font-semibold text-emerald-100">Liters</span></p>
      </div>

      {houses.length > 0 && (
        <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-5 tracking-tight">Today's Breakdown</h3>
          <div className="space-y-4">
            {houses.map(house => {
              const houseToday = todayRecords
                .filter(r => r.houseName === house.name)
                .reduce((sum, r) => sum + r.milkQuantity, 0);
              
              return (
                <div key={house.id} className="flex justify-between items-center text-sm group">
                  <span className="text-slate-600 font-medium group-hover:text-blue-600 transition-colors">{house.name}</span>
                  <span className="font-bold text-slate-900 bg-slate-50 px-3 py-1 rounded-lg">{houseToday.toFixed(1)} L</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        <Link
          to="/add"
          className="flex items-center p-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300"
        >
          <div className="bg-white/20 p-2 rounded-xl mr-4 backdrop-blur-sm">
            <PlusCircle size={24} strokeWidth={2.5} />
          </div>
          <span className="font-bold text-lg tracking-wide">Add Milk Entry</span>
        </Link>
        
        <Link
          to="/records"
          className="flex items-center p-5 bg-white text-slate-800 border border-slate-100 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300"
        >
          <div className="bg-blue-50 p-2 rounded-xl mr-4">
            <List className="text-blue-600" size={24} strokeWidth={2.5} />
          </div>
          <span className="font-bold text-lg tracking-wide">View Records</span>
        </Link>
        
        <Link
          to="/payment"
          className="flex items-center p-5 bg-white text-slate-800 border border-slate-100 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300"
        >
          <div className="bg-emerald-50 p-2 rounded-xl mr-4">
            <Calculator className="text-emerald-600" size={24} strokeWidth={2.5} />
          </div>
          <span className="font-bold text-lg tracking-wide">Calculate Payment</span>
        </Link>
        
        <Link
          to="/houses"
          className="flex items-center p-5 bg-white text-slate-800 border border-slate-100 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300"
        >
          <div className="bg-purple-50 p-2 rounded-xl mr-4">
            <HomeIcon className="text-purple-600" size={24} strokeWidth={2.5} />
          </div>
          <span className="font-bold text-lg tracking-wide">Manage Houses</span>
        </Link>
      </div>
    </div>
  );
}
