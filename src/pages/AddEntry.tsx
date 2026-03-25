import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../store';
import { format } from 'date-fns';
import { Save, Trash2, AlertTriangle, X } from 'lucide-react';

export function AddEntry() {
  const navigate = useNavigate();
  const location = useLocation();
  const { records, houses, addRecord, updateRecord, deleteRecord } = useStore();
  
  const editId = new URLSearchParams(location.search).get('edit');
  const existingRecord = editId ? records.find(r => r.id === editId) : null;

  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [houseName, setHouseName] = useState(houses[0]?.name || '');
  const [milkQuantity, setMilkQuantity] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    if (existingRecord) {
      setDate(existingRecord.date);
      setHouseName(existingRecord.houseName);
      setMilkQuantity(existingRecord.milkQuantity.toString());
    }
  }, [existingRecord]);

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!houseName || !milkQuantity) return;

    const recordData = {
      date,
      houseName,
      milkQuantity: parseFloat(milkQuantity),
    };

    if (existingRecord) {
      updateRecord(existingRecord.id, recordData);
    } else {
      addRecord(recordData);
    }
    
    navigate('/records');
  };

  const handleDelete = () => {
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (existingRecord) {
      deleteRecord(existingRecord.id);
      navigate('/records');
    }
  };

  return (
    <div className="space-y-6 pb-4">
      <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 tracking-tight">
          {existingRecord ? 'Edit Milk Entry' : 'Add Milk Entry'}
        </h2>
        
        <form onSubmit={handleSave} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 tracking-wide">Date</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-medium text-slate-700"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 tracking-wide">House Name</label>
            <select
              required
              value={houseName}
              onChange={(e) => setHouseName(e.target.value)}
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-medium text-slate-700 appearance-none"
            >
              <option value="" disabled>Select a house</option>
              {houses.map((house) => (
                <option key={house.id} value={house.name}>
                  {house.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 tracking-wide">Milk Quantity (Liters)</label>
            <input
              type="number"
              step="0.1"
              min="0"
              required
              value={milkQuantity}
              onChange={(e) => setMilkQuantity(e.target.value)}
              placeholder="e.g. 2.5"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-medium text-slate-700"
            />
          </div>

          <div className="pt-6 flex gap-4">
            <button
              type="submit"
              className="flex-1 flex items-center justify-center p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300 font-bold tracking-wide"
            >
              <Save className="mr-2" size={20} strokeWidth={2.5} />
              Save Entry
            </button>
            
            {existingRecord && (
              <button
                type="button"
                onClick={handleDelete}
                className="flex items-center justify-center p-4 bg-red-50 text-red-600 rounded-2xl hover:bg-red-100 hover:text-red-700 transition-colors border border-red-100"
              >
                <Trash2 size={24} strokeWidth={2.5} />
              </button>
            )}
          </div>
        </form>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl border border-slate-100 transform transition-all">
            <div className="flex justify-between items-center mb-5">
              <div className="flex items-center text-red-600 bg-red-50 p-2 rounded-xl">
                <AlertTriangle size={24} className="mr-2" strokeWidth={2.5} />
                <h3 className="text-lg font-bold tracking-tight">Delete Entry</h3>
              </div>
              <button 
                onClick={() => setShowDeleteModal(false)}
                className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-50 rounded-full transition-colors"
              >
                <X size={20} strokeWidth={2.5} />
              </button>
            </div>
            
            <p className="text-slate-600 mb-8 font-medium leading-relaxed">
              Are you sure you want to delete this milk entry? 
              <br/><br/>
              This action cannot be undone.
            </p>
            
            <div className="flex space-x-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 p-4 bg-slate-50 text-slate-700 rounded-2xl font-bold hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 p-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl font-bold hover:shadow-lg hover:shadow-red-500/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
