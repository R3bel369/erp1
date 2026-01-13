
import React, { useState } from 'react';
import { InventoryItem, UserRole } from '../types';
import { Toast } from './Toast';
import { ScannerModal } from './ScannerModal';
import { SessionManager } from '../services/sessionManager';

interface InventoryProps {
  items: InventoryItem[];
  userRole: UserRole;
  onUpdate: (items: InventoryItem[]) => void;
}

export const Inventory: React.FC<InventoryProps> = ({ items, userRole, onUpdate }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showScanner, setShowScanner] = useState(false);
  const [newItem, setNewItem] = useState<Partial<InventoryItem>>({
    name: '', sku: '', quantity: 0, cost: 0, price: 0
  });

  const handleCsvImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const lines = text.split('\n').filter(l => l.trim());
      const imported: InventoryItem[] = lines.slice(1).map(line => {
        const [name, sku, qty, cost, price] = line.split(',');
        return {
          id: Math.random().toString(36).substr(2, 9),
          name: (name || 'New Item').trim(),
          sku: (sku || 'SKU-TEMP').trim(),
          quantity: parseInt(qty || '0'),
          cost: parseFloat(cost || '0'),
          price: parseFloat(price || '0')
        };
      });
      onUpdate([...imported, ...items]);
      SessionManager.addAuditLog(`Bulk Imported ${imported.length} Items`);
    };
    reader.readAsText(file);
  };

  const handleScan = (code: string) => {
    setShowScanner(false);
    setError(`Item identified: ${code}. Link to database pending...`);
    SessionManager.addAuditLog(`Scanner Used: Identfied ${code}`);
  };

  const calculateStockOut = (item: InventoryItem) => {
    const days = Math.floor(item.quantity / 1.5);
    return days < 3 ? 'URGENT' : `${days} days`;
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this SKU? This action is irreversible.')) {
      const updatedItems = items.filter(item => item.id !== id);
      onUpdate(updatedItems);
      SessionManager.addAuditLog(`Inventory Item Deleted: ID ${id}`);
    }
  };

  const handleAddNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.name || !newItem.sku) {
      setError("Name and SKU are mandatory fields.");
      return;
    }

    const item: InventoryItem = {
      id: Math.random().toString(36).substr(2, 9),
      name: newItem.name,
      sku: newItem.sku,
      quantity: Number(newItem.quantity) || 0,
      cost: Number(newItem.cost) || 0,
      price: Number(newItem.price) || 0
    };

    onUpdate([item, ...items]);
    setNewItem({ name: '', sku: '', quantity: 0, cost: 0, price: 0 });
    setIsAdding(false);
    SessionManager.addAuditLog(`New Inventory Item Created: ${item.name} (${item.sku})`);
  };

  return (
    <div className="space-y-6">
      {error && <Toast message={error} type="error" onClose={() => setError(null)} />}
      {showScanner && <ScannerModal onClose={() => setShowScanner(false)} onScan={handleScan} />}
      
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Inventory Intel</h2>
          <p className="text-slate-500">Managing {items.length} active stock units.</p>
        </div>
        <div className="flex gap-2">
          <label className="cursor-pointer bg-white border border-slate-200 text-slate-600 px-4 py-2.5 rounded-xl font-bold hover:bg-slate-50 transition-all flex items-center">
            📥 Import CSV
            <input type="file" accept=".csv" className="hidden" onChange={handleCsvImport} />
          </label>
          <button 
            onClick={() => setShowScanner(true)}
            className="bg-slate-50 text-slate-900 border border-slate-200 px-4 py-2.5 rounded-xl font-bold hover:bg-slate-100 transition-all flex items-center"
          >
            📸 Scan IoT
          </button>
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className={`${isAdding ? 'bg-slate-200 text-slate-600' : 'bg-emerald-600 text-white'} px-6 py-2.5 rounded-xl font-bold hover:opacity-90 transition-all shadow-lg`}
          >
            {isAdding ? 'Cancel' : '+ Add SKU'}
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl animate-slide-up">
          <h3 className="text-lg font-black text-slate-900 mb-6">Create New SKU Entry</h3>
          <form onSubmit={handleAddNewItem} className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="md:col-span-2 space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Product Name</label>
              <input 
                type="text" 
                required
                value={newItem.name}
                onChange={e => setNewItem({...newItem, name: e.target.value})}
                className="w-full p-3 bg-slate-50 rounded-xl border border-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none font-bold"
                placeholder="e.g. Sony A7 IV"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">SKU Code</label>
              <input 
                type="text" 
                required
                value={newItem.sku}
                onChange={e => setNewItem({...newItem, sku: e.target.value})}
                className="w-full p-3 bg-slate-50 rounded-xl border border-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none font-bold"
                placeholder="CAM-SNY-01"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quantity</label>
              <input 
                type="number" 
                value={newItem.quantity}
                onChange={e => setNewItem({...newItem, quantity: Number(e.target.value)})}
                className="w-full p-3 bg-slate-50 rounded-xl border border-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none font-bold"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Price ($)</label>
              <input 
                type="number" 
                step="0.01"
                value={newItem.price}
                onChange={e => setNewItem({...newItem, price: Number(e.target.value)})}
                className="w-full p-3 bg-slate-50 rounded-xl border border-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none font-bold"
              />
            </div>
            <div className="md:col-span-5 pt-4">
              <button type="submit" className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl hover:bg-slate-800 transition-all shadow-xl">
                PROVISION SKU INTO DATABASE
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase">Product Details</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase">SKU</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase text-right">Current Qty</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase text-center">Predicted Stock-out</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase text-right">MSRP</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-900">{item.name}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-black">Entry: #{item.id.substr(0, 6)}</p>
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-slate-500">{item.sku}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`font-black ${item.quantity < 5 ? 'text-red-500' : 'text-slate-900'}`}>
                      {item.quantity}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${item.quantity < 5 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-blue-50 text-blue-600'}`}>
                      {calculateStockOut(item)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-black text-emerald-600">${item.price.toFixed(2)}</td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={() => handleDelete(item.id)}
                      className="p-3 opacity-0 group-hover:opacity-100 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all border border-red-100"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-20 text-center text-slate-400 italic">No inventory records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
