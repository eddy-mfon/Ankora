import { useState } from 'react';
import { Package, Search, Plus, Filter, AlertTriangle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

const mockInventory = [
  { id: 1, name: 'Tomato Seeds (Heirloom)', category: 'Seeds', quantity: 2500, unit: 'seeds', status: 'Optimal' },
  { id: 2, name: 'Nitrogen Fertilizer (N-20)', category: 'Fertilizers', quantity: 45, unit: 'kg', status: 'Low Stock' },
  { id: 3, name: 'Organic Compost', category: 'Soil', quantity: 120, unit: 'bags', status: 'Optimal' },
  { id: 4, name: 'Irrigation Drip Tape', category: 'Equipment', quantity: 1500, unit: 'meters', status: 'Optimal' },
  { id: 5, name: 'Carrot Seeds (Nantes)', category: 'Seeds', quantity: 500, unit: 'seeds', status: 'Reorder' },
];

export default function Inventory() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-7xl mx-auto h-full overflow-y-auto hide-scrollbar text-harvest-dark font-sans relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/70 backdrop-blur-xl p-6 rounded-3xl border border-white shadow-sm z-10 relative">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-harvest-sage/10 text-harvest-sage rounded-2xl flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Inventory</h1>
            <p className="text-gray-500 font-medium tracking-wide">Manage seeds, fertilizers, and equipment</p>
          </div>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <Button className="bg-harvest-lime text-harvest-dark hover:bg-harvest-lime/90 font-bold gap-2">
            <Plus className="w-4 h-4" /> Add Item
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
         <Card className="p-6 bg-white shadow-sm rounded-3xl border-transparent">
            <div className="text-gray-500 font-bold uppercase tracking-wider text-xs mb-2">Total Items</div>
            <div className="text-4xl font-bold">1,245</div>
         </Card>
         <Card className="p-6 bg-orange-50 shadow-sm rounded-3xl border-transparent">
            <div className="text-orange-600 font-bold uppercase tracking-wider text-xs mb-2">Low Stock Alerts</div>
            <div className="text-4xl font-bold text-orange-700">12</div>
         </Card>
         <Card className="p-6 bg-harvest-sage text-white shadow-sm rounded-3xl border-transparent">
            <div className="text-white/70 font-bold uppercase tracking-wider text-xs mb-2">Value Estimated</div>
            <div className="text-4xl font-bold">$14.5k</div>
         </Card>
      </div>

      <Card className="bg-white/80 backdrop-blur-md rounded-3xl border-white shadow-lg overflow-hidden relative z-10">
        <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center bg-white/50">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search inventory..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-harvest-sage/20 focus:border-harvest-sage/50 text-sm font-medium transition-all"
            />
          </div>
          <Button variant="outline" className="rounded-full shadow-sm bg-white gap-2">
            <Filter className="w-4 h-4" /> Filter
          </Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase bg-gray-50/80 text-gray-500 font-bold">
              <tr>
                <th className="px-6 py-4">Item Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Quantity</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockInventory.map(item => (
                <tr key={item.id} className="border-b border-gray-50 hover:bg-black/5 transition-colors">
                  <td className="px-6 py-4 font-semibold">{item.name}</td>
                  <td className="px-6 py-4 text-gray-500 font-medium">{item.category}</td>
                  <td className="px-6 py-4 font-bold">{item.quantity} <span className="text-gray-400 font-medium text-xs">{item.unit}</span></td>
                  <td className="px-6 py-4 w-40">
                    <div className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1.5 ${
                      item.status === 'Optimal' ? 'bg-emerald-50 text-emerald-700' :
                      item.status === 'Low Stock' ? 'bg-orange-50 text-orange-700' :
                      'bg-red-50 text-red-700'
                    }`}>
                       {item.status !== 'Optimal' && <AlertTriangle className="w-3 h-3" />}
                       {item.status}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" className="font-semibold text-harvest-sage">Edit</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      
    </div>
  );
}
