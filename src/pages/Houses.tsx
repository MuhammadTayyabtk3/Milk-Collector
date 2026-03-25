import React, { useState } from 'react';
import { useStore } from '../store';
import { Plus, Edit2, Trash2, Check, X, AlertTriangle } from 'lucide-react';

export function Houses() {
  const { houses, addHouse, updateHouse, deleteHouse } = useStore();
  const [newHouseName, setNewHouseName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [houseToDelete, setHouseToDelete] = useState<{id: string, name: string} | null>(null);

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newHouseName.trim()) {
      addHouse(newHouseName.trim());
      setNewHouseName('');
    }
  };

  const startEdit = (id: string, currentName: string) => {
    setEditingId(id);
    setEditName(currentName);
  };

  const saveEdit = (id: string) => {
    if (editName.trim()) {
      updateHouse(id, editName.trim());
    }
    setEditingId(null);
  };

  const handleDelete = (id: string, name: string) => {
    setHouseToDelete({ id, name });
  };

  const confirmDelete = () => {
    if (houseToDelete) {
      deleteHouse(houseToDelete.id);
      setHouseToDelete(null);
    }
  };

  return (
    <div className="space-y-6 pb-4">
      <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 tracking-tight">Manage Houses</h2>
        
        <form onSubmit={handleAdd} className="flex space-x-3 mb-8">
          <input
            type="text"
            value={newHouseName}
            onChange={(e) => setNewHouseName(e.target.value)}
            placeholder="New house name..."
            className="flex-1 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-medium text-slate-700"
          />
          <button
            type="submit"
            disabled={!newHouseName.trim()}
            className="flex items-center justify-center px-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none transition-all duration-300"
          >
            <Plus size={24} strokeWidth={2.5} />
          </button>
        </form>

        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Existing Houses</h3>
          {houses.length === 0 ? (
            <p className="text-slate-500 text-center py-8 font-medium bg-slate-50 rounded-2xl border border-dashed border-slate-200">No houses added yet.</p>
          ) : (
            houses.map((house) => (
              <div key={house.id} className="flex items-center justify-between p-5 bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all group">
                {editingId === house.id ? (
                  <div className="flex-1 flex items-center space-x-3 mr-2">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="flex-1 p-3 bg-slate-50 border border-blue-300 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/20 outline-none font-medium text-slate-800"
                      autoFocus
                    />
                    <button onClick={() => saveEdit(house.id)} className="p-3 text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors">
                      <Check size={20} strokeWidth={2.5} />
                    </button>
                    <button onClick={() => setEditingId(null)} className="p-3 text-slate-400 hover:bg-slate-100 rounded-xl transition-colors">
                      <X size={20} strokeWidth={2.5} />
                    </button>
                  </div>
                ) : (
                  <>
                    <span className="font-bold text-slate-800 text-lg tracking-tight">{house.name}</span>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => startEdit(house.id, house.name)}
                        className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                      >
                        <Edit2 size={18} strokeWidth={2.5} />
                      </button>
                      <button
                        onClick={() => handleDelete(house.id, house.name)}
                        className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                      >
                        <Trash2 size={18} strokeWidth={2.5} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {houseToDelete && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl border border-slate-100 transform transition-all">
            <div className="flex justify-between items-center mb-5">
              <div className="flex items-center text-red-600 bg-red-50 p-2 rounded-xl">
                <AlertTriangle size={24} className="mr-2" strokeWidth={2.5} />
                <h3 className="text-lg font-bold tracking-tight">Delete House</h3>
              </div>
              <button 
                onClick={() => setHouseToDelete(null)}
                className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-50 rounded-full transition-colors"
              >
                <X size={20} strokeWidth={2.5} />
              </button>
            </div>
            
            <p className="text-slate-600 mb-8 font-medium leading-relaxed">
              Are you sure you want to delete <span className="font-bold text-slate-900">{houseToDelete.name}</span>? 
              <br/><br/>
              This will NOT delete its past records, but you won't be able to add new ones for it.
            </p>
            
            <div className="flex space-x-4">
              <button
                onClick={() => setHouseToDelete(null)}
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
