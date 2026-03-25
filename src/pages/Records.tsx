import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store';
import { format, parseISO } from 'date-fns';
import { Edit2, Filter, AlertTriangle, X } from 'lucide-react';

export function Records() {
  const { records, houses, resetMonthlyRecords } = useStore();
  const [selectedMonth, setSelectedMonth] = useState(format(new Date(), 'yyyy-MM'));
  const [selectedHouse, setSelectedHouse] = useState<string>('all');
  const [showResetModal, setShowResetModal] = useState(false);

  const filteredRecords = useMemo(() => {
    return records
      .filter(r => r.date.startsWith(selectedMonth))
      .filter(r => selectedHouse === 'all' || r.houseName === selectedHouse)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [records, selectedMonth, selectedHouse]);

  const houseTotals = useMemo<Record<string, number>>(() => {
    const totals: Record<string, number> = {};
    const monthRecords = records.filter(r => r.date.startsWith(selectedMonth));
    
    monthRecords.forEach(r => {
      totals[r.houseName] = (totals[r.houseName] || 0) + r.milkQuantity;
    });
    return totals;
  }, [records, selectedMonth]);

  const totalMonthlyMilk = (Object.values(houseTotals) as number[]).reduce((sum, val) => sum + val, 0);

  const handleReset = () => {
    setShowResetModal(true);
  };

  const confirmReset = () => {
    resetMonthlyRecords(selectedMonth);
    setShowResetModal(false);
  };

  return (
    <div className="space-y-6 pb-4">
      <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800 tracking-tight">Filters</h2>
          <div className="bg-slate-50 p-2 rounded-xl">
            <Filter size={20} className="text-slate-500" strokeWidth={2.5} />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="w-full p-3.5 text-sm font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
          />
          
          <select
            value={selectedHouse}
            onChange={(e) => setSelectedHouse(e.target.value)}
            className="w-full p-3.5 text-sm font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all appearance-none"
          >
            <option value="all">All Houses</option>
            {houses.map(h => (
              <option key={h.id} value={h.name}>{h.name}</option>
            ))}
          </select>
        </div>
      </div>

      {houses.filter(h => selectedHouse === 'all' || h.name === selectedHouse).map(house => {
        const houseRecords = filteredRecords.filter(r => r.houseName === house.name);
        const houseTotal = houseRecords.reduce((sum, r) => sum + r.milkQuantity, 0);

        if (houseRecords.length === 0) return null;

        return (
          <div key={house.id} className="bg-white rounded-3xl overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 mb-6">
            <div className="p-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100/50 flex justify-between items-center">
              <h3 className="font-bold text-blue-900 text-lg tracking-tight">{house.name}</h3>
              <span className="font-bold text-blue-700 bg-white px-3 py-1 rounded-lg shadow-sm">Total: {houseTotal.toFixed(1)} L</span>
            </div>
            <div className="divide-y divide-slate-100">
              {houseRecords.map((record) => (
                <div key={record.id} className="p-5 flex items-center justify-between hover:bg-slate-50 transition-colors group">
                  <div>
                    <p className="text-sm font-medium text-slate-500">{format(parseISO(record.date), 'MMM dd, yyyy')}</p>
                  </div>
                  <div className="flex items-center space-x-5">
                    <span className="font-bold text-slate-800 text-lg">{record.milkQuantity.toFixed(1)} L</span>
                    <Link to={`/add?edit=${record.id}`} className="p-2.5 text-slate-400 hover:text-blue-600 rounded-xl hover:bg-blue-50 transition-all opacity-100 sm:opacity-0 sm:group-hover:opacity-100">
                      <Edit2 size={18} strokeWidth={2.5} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {filteredRecords.length === 0 && (
        <div className="bg-white rounded-3xl p-10 text-center text-slate-500 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 font-medium">
          No records found for the selected filters.
        </div>
      )}

      <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
        <h3 className="font-bold text-slate-800 mb-5 tracking-tight text-lg">Monthly Summary</h3>
        
        <div className="space-y-4 mb-6">
          {Object.entries(houseTotals).map(([house, total]: [string, number]) => (
            <div key={house} className="flex justify-between items-center text-sm">
              <span className="text-slate-600 font-medium">{house}</span>
              <span className="font-bold text-slate-900 bg-slate-50 px-3 py-1 rounded-lg">{total.toFixed(1)} L</span>
            </div>
          ))}
        </div>
        
        <div className="pt-5 border-t border-slate-100 flex justify-between items-center">
          <span className="font-bold text-slate-800">Total Milk</span>
          <span className="text-2xl font-black text-emerald-500">{totalMonthlyMilk.toFixed(1)} L</span>
        </div>
      </div>

      <div className="pt-2">
        <button
          onClick={handleReset}
          className="w-full flex items-center justify-center p-4 bg-white text-red-500 border-2 border-red-100 rounded-2xl shadow-sm hover:bg-red-50 hover:border-red-200 transition-all font-bold tracking-wide"
        >
          <AlertTriangle className="mr-2" size={20} strokeWidth={2.5} />
          Reset Month Records
        </button>
      </div>

      {showResetModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl border border-slate-100 transform transition-all">
            <div className="flex justify-between items-center mb-5">
              <div className="flex items-center text-red-600 bg-red-50 p-2 rounded-xl">
                <AlertTriangle size={24} className="mr-2" strokeWidth={2.5} />
                <h3 className="text-lg font-bold tracking-tight">Reset Records</h3>
              </div>
              <button 
                onClick={() => setShowResetModal(false)}
                className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-50 rounded-full transition-colors"
              >
                <X size={20} strokeWidth={2.5} />
              </button>
            </div>
            
            <p className="text-slate-600 mb-8 font-medium leading-relaxed">
              Are you sure you want to delete all records for <span className="font-bold text-slate-900">{format(parseISO(selectedMonth + '-01'), 'MMMM yyyy')}</span>? 
              <br/><br/>
              This action cannot be undone.
            </p>
            
            <div className="flex space-x-4">
              <button
                onClick={() => setShowResetModal(false)}
                className="flex-1 p-4 bg-slate-50 text-slate-700 rounded-2xl font-bold hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmReset}
                className="flex-1 p-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl font-bold hover:shadow-lg hover:shadow-red-500/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                Delete All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
