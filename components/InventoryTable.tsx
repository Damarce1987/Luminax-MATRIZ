
import React, { useState } from 'react';
import { InventoryItem } from '../types';
import Icon from './Icon';
import { addInventoryItem } from '../services/analytics/businessDataService';
import Skeleton from './Skeleton';

interface InventoryTableProps {
  items: InventoryItem[];
  onItemAdded?: () => void;
  isLoading?: boolean;
}

const statusColorMap = {
  'In Stock': 'bg-green-500',
  'Low Stock': 'bg-yellow-500',
  'Out of Stock': 'bg-red-500',
};

const InventoryTable: React.FC<InventoryTableProps> = ({ items, onItemAdded, isLoading }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showReorderOnly, setShowReorderOnly] = useState(false);
  const [sortByUrgency, setSortByUrgency] = useState(false);
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);
  
  // Creation Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [newItem, setNewItem] = useState({
      name: '',
      stock: 0,
      reorderPoint: 10,
      supplier: '',
      supplierContact: '',
      leadTime: 7,
      dailyDemand: 1,
      lastRestockDate: new Date().toISOString().split('T')[0]
  });

  const filteredItems = items.filter((item) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch = item.name.toLowerCase().includes(query) ||
                          item.status.toLowerCase().includes(query) ||
                          item.supplier.toLowerCase().includes(query);
    const matchesReorder = showReorderOnly ? (item.suggestedReorderQty || 0) > 0 : true;
    return matchesSearch && matchesReorder;
  });

  const displayedItems = sortByUrgency 
    ? [...filteredItems].sort((a, b) => {
        // Priority 1: Out of Stock
        if (a.status === 'Out of Stock' && b.status !== 'Out of Stock') return -1;
        if (a.status !== 'Out of Stock' && b.status === 'Out of Stock') return 1;
        
        // Priority 2: Higher Suggested Reorder Qty
        const qtyA = a.suggestedReorderQty || 0;
        const qtyB = b.suggestedReorderQty || 0;
        return qtyB - qtyA;
      })
    : filteredItems;

  const toggleExpand = (id: string) => {
    setExpandedItemId(expandedItemId === id ? null : id);
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      
      // Validation
      if (newItem.stock < 0 || newItem.reorderPoint <= 0 || newItem.leadTime <= 0 || newItem.dailyDemand <= 0) {
          setFormError("Stock must be 0 or greater. Reorder point, lead time, and daily demand must be greater than 0.");
          return;
      }
      
      try {
          setFormError(null);
          await addInventoryItem(newItem);
          setShowAddModal(false);
          // Reset form
          setNewItem({
            name: '',
            stock: 0,
            reorderPoint: 10,
            supplier: '',
            supplierContact: '',
            leadTime: 7,
            dailyDemand: 1,
            lastRestockDate: new Date().toISOString().split('T')[0]
          });
          if (onItemAdded) {
              onItemAdded();
          }
      } catch (error) {
          console.error("Error creating item", error);
          setFormError("An error occurred while creating the item.");
      }
  };

  return (
    <div className="bg-gray-800/50 p-4 rounded-lg shadow-lg border border-gray-700 h-full flex flex-col relative">
      <div className="flex justify-between items-center mb-4">
        <div>
            <h3 className="text-lg font-semibold text-white">Inventory Overview</h3>
            <p className="text-[10px] text-pink-400 font-mono tracking-wider">JHOANA CABANA MANAGER</p>
        </div>
        <div className="flex gap-2">
            <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center px-2 py-1 rounded text-xs font-medium bg-green-600 text-white hover:bg-green-700 transition-colors"
                title="Create New Item"
            >
                <Icon name="plus" className="w-4 h-4 mr-1" />
                Add
            </button>
            <button
                onClick={() => setSortByUrgency(!sortByUrgency)}
                className={`flex items-center px-2 py-1 rounded text-xs font-medium transition-colors ${
                sortByUrgency ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
                title="Sort by Urgency (Out of Stock & High Reorder Qty)"
            >
                <Icon name="sort" className="w-4 h-4 mr-1" />
                Urgency
            </button>
            <button
            onClick={() => setShowReorderOnly(!showReorderOnly)}
            className={`flex items-center px-2 py-1 rounded text-xs font-medium transition-colors ${
                showReorderOnly ? 'bg-orange-500 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
            title="Show only items needing reorder"
            >
            <Icon name="cart" className="w-4 h-4 mr-1" />
            {showReorderOnly ? 'All' : 'Reorder'}
            </button>
        </div>
      </div>
      
      <div className="relative mb-4">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon name="search" className="w-5 h-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="block w-full pl-10 pr-3 py-2 border border-gray-600 rounded-md leading-5 bg-gray-700/50 text-gray-300 placeholder-gray-400 focus:outline-none focus:bg-gray-700 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
          placeholder="Filter by name, status, or supplier..."
        />
      </div>

      <div className="space-y-3 overflow-y-auto flex-1">
        {isLoading ? (
             [1, 2, 3, 4, 5].map(i => <Skeleton key={i} className="h-16 w-full" />)
        ) : displayedItems.length > 0 ? (
          displayedItems.map((item) => (
            <div key={item.id} className="bg-gray-700/50 rounded-md overflow-hidden transition-all duration-200">
                <div 
                    onClick={() => toggleExpand(item.id)}
                    className="grid grid-cols-12 items-center p-3 gap-2 cursor-pointer hover:bg-gray-600/50"
                >
                    <div className="col-span-1 text-gray-400">
                         <Icon name={expandedItemId === item.id ? "chevronUp" : "chevronDown"} className="w-4 h-4" />
                    </div>
                    <span className="text-white col-span-4 text-sm font-medium truncate" title={item.name}>{item.name}</span>
                    
                    <div className="col-span-3 flex justify-center">
                        <span className={`text-[10px] font-bold py-1 px-2 uppercase rounded-full text-white truncate ${statusColorMap[item.status]}`}>
                            {item.status}
                        </span>
                    </div>
                    
                    <span className="text-white text-right font-mono text-sm col-span-2">{item.stock}</span>

                    <div className="col-span-2 flex justify-end">
                        {item.suggestedReorderQty && item.suggestedReorderQty > 0 ? (
                        <div className="flex items-center bg-orange-500/20 text-orange-300 px-2 py-1 rounded border border-orange-500/30" title={`Suggest reordering ${item.suggestedReorderQty} units`}>
                            <Icon name="cart" className="w-3 h-3 mr-1" />
                            <span className="text-xs font-bold">+{item.suggestedReorderQty}</span>
                        </div>
                        ) : (
                        <span className="text-gray-500 text-xs">-</span>
                        )}
                    </div>
                </div>
                
                {/* Expanded Details Panel */}
                {expandedItemId === item.id && (
                    <div className="bg-gray-800/80 p-4 border-t border-gray-600 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fadeIn">
                        <div className="space-y-2">
                             <div className="flex items-center text-gray-300 text-xs uppercase font-bold tracking-wider mb-2">
                                <Icon name="truck" className="w-4 h-4 mr-2 text-blue-400" />
                                Supplier Details
                             </div>
                             <div className="text-sm">
                                <p className="text-gray-400">Vendor:</p>
                                <p className="text-white font-medium">{item.supplier}</p>
                             </div>
                             <div className="text-sm">
                                <p className="text-gray-400">Contact:</p>
                                <a href={`mailto:${item.supplierContact}`} className="text-blue-400 hover:underline">{item.supplierContact}</a>
                             </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center text-gray-300 text-xs uppercase font-bold tracking-wider mb-2">
                                <Icon name="history" className="w-4 h-4 mr-2 text-green-400" />
                                Inventory Stats
                             </div>
                             <div className="flex justify-between text-sm border-b border-gray-700 pb-1">
                                <span className="text-gray-400">Last Restock:</span>
                                <span className="text-white">{item.lastRestockDate}</span>
                             </div>
                             <div className="flex justify-between text-sm border-b border-gray-700 pb-1 pt-1">
                                <span className="text-gray-400">Reorder Point:</span>
                                <span className="text-red-300">{item.reorderPoint} units</span>
                             </div>
                             <div className="flex justify-between text-sm pt-1">
                                <span className="text-gray-400">Safety Stock Target:</span>
                                <span className="text-green-300">{Math.ceil(item.reorderPoint * 2.5)} units</span>
                             </div>
                        </div>
                    </div>
                )}
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-500 py-8">
            <Icon name="search" className="w-8 h-8 mb-2 opacity-50" />
            <p>No items found</p>
          </div>
        )}
      </div>

      {/* CREATE MODAL */}
      {showAddModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
              <div className="bg-gray-800 w-full max-w-md max-h-[90vh] overflow-y-auto border border-gray-600 rounded-xl shadow-2xl p-6 animate-in fade-in zoom-in duration-200">
                  <div className="flex justify-between items-center mb-6 border-b border-gray-700 pb-4">
                      <div>
                        <h2 className="text-xl font-bold text-white">New Inventory Item</h2>
                        <p className="text-xs text-gray-400">Add a product to the LuminaX ecosystem</p>
                      </div>
                      <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-gray-700 rounded">
                          <Icon name="close" className="w-6 h-6" />
                      </button>
                  </div>
                  <form onSubmit={handleCreateSubmit} className="space-y-5">
                      {formError && (
                          <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-xs p-3 rounded-lg">
                              {formError}
                          </div>
                      )}
                      <div>
                          <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Product Name</label>
                          <input required type="text" className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500 transition-all"
                            placeholder="e.g. Quantum Inverter X1"
                            value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Initial Stock</label>
                            <input required type="number" min="0" className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                                value={newItem.stock} onChange={e => setNewItem({...newItem, stock: parseInt(e.target.value) || 0})} />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Reorder Point</label>
                            <input required type="number" min="1" className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                                value={newItem.reorderPoint} onChange={e => setNewItem({...newItem, reorderPoint: parseInt(e.target.value) || 0})} />
                          </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Lead Time (Days)</label>
                            <input required type="number" min="1" className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                                value={newItem.leadTime} onChange={e => setNewItem({...newItem, leadTime: parseInt(e.target.value) || 0})} />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Daily Demand</label>
                            <input required type="number" min="1" className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                                value={newItem.dailyDemand} onChange={e => setNewItem({...newItem, dailyDemand: parseInt(e.target.value) || 0})} />
                          </div>
                      </div>

                      <div className="space-y-4 pt-2 border-t border-gray-700">
                        <div>
                            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Supplier Name</label>
                            <input required type="text" className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all"
                                placeholder="Vendor Name"
                                value={newItem.supplier} onChange={e => setNewItem({...newItem, supplier: e.target.value})} />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Supplier Contact (Email)</label>
                            <input required type="email" className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all"
                                placeholder="contact@supplier.com"
                                value={newItem.supplierContact} onChange={e => setNewItem({...newItem, supplierContact: e.target.value})} />
                        </div>
                      </div>
                      
                      <div className="pt-6 flex justify-end space-x-3">
                          <button type="button" onClick={() => setShowAddModal(false)} className="px-5 py-2.5 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white transition-all font-medium">
                            Cancel
                          </button>
                          <button type="submit" className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-pink-600 to-rose-600 text-white hover:from-pink-500 hover:to-rose-500 transition-all font-bold shadow-lg shadow-pink-900/20">
                            Create Item
                          </button>
                      </div>
                  </form>
              </div>
          </div>
      )}
    </div>
  );
};

export default InventoryTable;
