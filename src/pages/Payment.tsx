import { useState, useMemo } from 'react';
import { useStore } from '../store';
import { format } from 'date-fns';
import { Calculator, Receipt, Home } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export function Payment() {
  const { records, houses, housePrices, setHousePrice } = useStore();
  const [selectedMonth, setSelectedMonth] = useState(format(new Date(), 'yyyy-MM'));
  const [selectedHouse, setSelectedHouse] = useState<string>('all');

  const monthRecords = useMemo(() => {
    return records.filter(r => r.date.startsWith(selectedMonth));
  }, [records, selectedMonth]);

  const houseTotals = useMemo<Record<string, number>>(() => {
    const totals: Record<string, number> = {};
    houses.forEach(h => totals[h.name] = 0); // Initialize all houses
    
    monthRecords.forEach(r => {
      totals[r.houseName] = (totals[r.houseName] || 0) + r.milkQuantity;
    });
    return totals;
  }, [monthRecords, houses]);

  const totalMonthlyMilk = (Object.values(houseTotals) as number[]).reduce((sum, val) => sum + val, 0);
  
  const grandTotalPayment = Object.entries(houseTotals).reduce((sum, [name, amount]) => {
    const price = housePrices?.[name] || 0;
    return sum + ((amount as number) * price);
  }, 0);

  const chartData = Object.entries(houseTotals).map(([name, amount]: [string, number]) => ({
    name,
    liter: Number(amount.toFixed(1))
  })).filter(d => d.liter > 0);

  const filteredHouses = selectedHouse === 'all' 
    ? Object.entries(houseTotals).filter(([_, amount]) => (amount as number) > 0)
    : Object.entries(houseTotals).filter(([name, amount]) => name === selectedHouse && (amount as number) > 0);

  return (
    <div className="space-y-6 pb-4">
      <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
        <div className="flex items-center space-x-4 mb-6">
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-3 rounded-2xl shadow-inner">
            <Calculator className="text-blue-600" size={28} strokeWidth={2.5} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Payment Calculator</h2>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 tracking-wide">Select Month</label>
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-medium text-slate-700"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 tracking-wide">Select House</label>
            <select
              value={selectedHouse}
              onChange={(e) => setSelectedHouse(e.target.value)}
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-medium text-slate-700 appearance-none"
            >
              <option value="all">All Houses</option>
              {houses.map(h => (
                <option key={h.id} value={h.name}>{h.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {selectedHouse === 'all' && filteredHouses.length > 0 && (
          <h3 className="font-bold text-slate-800 px-2 tracking-tight text-lg">Payment Breakdown by House</h3>
        )}
        
        {filteredHouses.map(([name, amount]) => {
          const price = housePrices?.[name] || 0;
          const housePayment = (amount as number) * price;
          
          return (
            <div key={name} className="bg-white rounded-3xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="font-bold text-slate-800 text-xl flex items-center tracking-tight">
                    <Home size={20} className="mr-2 text-blue-500" strokeWidth={2.5} />
                    {name}
                  </h4>
                  <p className="text-sm text-slate-500 mt-1.5 font-medium">Total Milk: <span className="font-bold text-slate-800 bg-slate-50 px-2 py-0.5 rounded-md">{(amount as number).toFixed(1)} L</span></p>
                </div>
                <div className="text-right">
                  <p className="font-black text-emerald-500 text-3xl tracking-tight">Rs {housePayment.toFixed(2)}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Total Payment</p>
                </div>
              </div>
              
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
                <label className="text-sm font-bold text-slate-700 tracking-wide">Rate per Liter</label>
                <div className="relative w-36">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="text-slate-400 font-bold text-sm">Rs</span>
                  </div>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={price || ''}
                    onChange={(e) => setHousePrice(name, parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                    className="w-full pl-10 p-3 text-sm font-bold text-slate-800 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-sm"
                  />
                </div>
              </div>
            </div>
          );
        })}
        
        {filteredHouses.length === 0 && (
          <div className="bg-white rounded-3xl p-10 text-center text-slate-500 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 font-medium">
            No milk records found for {selectedHouse === 'all' ? 'this month' : 'this house'}.
          </div>
        )}
      </div>

      {selectedHouse === 'all' && totalMonthlyMilk > 0 && (
        <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-3xl p-8 shadow-xl shadow-indigo-500/20 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
          <div className="flex items-center justify-between mb-6 opacity-90 relative z-10">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-100">Grand Total (All Houses)</span>
            <Receipt size={24} strokeWidth={2.5} />
          </div>
          <div className="text-5xl font-black mb-8 tracking-tight relative z-10">
            Rs {grandTotalPayment.toFixed(2)}
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/20 relative z-10">
            <div>
              <p className="text-blue-200 text-[10px] font-bold uppercase tracking-widest mb-1">Total Milk</p>
              <p className="font-black text-2xl">{totalMonthlyMilk.toFixed(1)} L</p>
            </div>
          </div>
        </div>
      )}

      {chartData.length > 0 && selectedHouse === 'all' && (
        <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-8 tracking-tight text-lg">Milk Collection by House</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                <Tooltip 
                  cursor={{ fill: '#f3f4f6' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="liter" fill="#4f46e5" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
