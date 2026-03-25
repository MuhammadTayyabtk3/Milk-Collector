import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MilkRecord, House } from './types';

interface AppState {
  records: MilkRecord[];
  houses: House[];
  pricePerLiter: number;
  housePrices: Record<string, number>;
  addRecord: (record: Omit<MilkRecord, 'id'>) => void;
  updateRecord: (id: string, record: Omit<MilkRecord, 'id'>) => void;
  deleteRecord: (id: string) => void;
  addHouse: (name: string) => void;
  updateHouse: (id: string, newName: string) => void;
  deleteHouse: (id: string) => void;
  setPricePerLiter: (price: number) => void;
  setHousePrice: (houseName: string, price: number) => void;
  resetMonthlyRecords: (month: string) => void; // YYYY-MM
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      records: [],
      houses: [
        { id: '1', name: 'House 1' },
        { id: '2', name: 'House 2' },
      ],
      pricePerLiter: 0,
      housePrices: {},
      addRecord: (record) =>
        set((state) => ({
          records: [
            ...state.records,
            { ...record, id: crypto.randomUUID() },
          ],
        })),
      updateRecord: (id, updatedRecord) =>
        set((state) => ({
          records: state.records.map((r) =>
            r.id === id ? { ...updatedRecord, id } : r
          ),
        })),
      deleteRecord: (id) =>
        set((state) => ({
          records: state.records.filter((r) => r.id !== id),
        })),
      addHouse: (name) =>
        set((state) => ({
          houses: [...state.houses, { id: crypto.randomUUID(), name }],
        })),
      updateHouse: (id, newName) =>
        set((state) => {
          const houseToEdit = state.houses.find(h => h.id === id);
          if (!houseToEdit) return state;
          const oldName = houseToEdit.name;
          return {
            houses: state.houses.map(h => h.id === id ? { ...h, name: newName } : h),
            records: state.records.map(r => r.houseName === oldName ? { ...r, houseName: newName } : r)
          };
        }),
      deleteHouse: (id) =>
        set((state) => ({
          houses: state.houses.filter((h) => h.id !== id),
        })),
      setPricePerLiter: (price) =>
        set(() => ({ pricePerLiter: price })),
      setHousePrice: (houseName, price) =>
        set((state) => ({
          housePrices: { ...(state.housePrices || {}), [houseName]: price },
        })),
      resetMonthlyRecords: (month) =>
        set((state) => ({
          records: state.records.filter((r) => !r.date.startsWith(month)),
        })),
    }),
    {
      name: 'milk-collector-storage',
    }
  )
);
