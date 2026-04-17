import React from 'react';
import { useStore } from '../store';
import { Search } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Header({ searchQuery, setSearchQuery }: HeaderProps) {
  const { orders } = useStore();
  
  const currentMonthSales = orders
    .filter(o => o.status === 'Completed' && new Date(o.date).getMonth() === new Date().getMonth())
    .reduce((sum, o) => sum + o.total, 0);

  const pendingOrders = orders.filter(o => o.status === 'Pending').length;

  return (
    <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4 shrink-0">
      <div className="relative w-full lg:w-auto">
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-surface-light border border-accent/20 text-text-dim text-sm px-10 py-2.5 w-full lg:w-[400px] rounded focus:outline-none focus:border-accent transition-colors marker:text-text-main placeholder-text-dim/50"
          placeholder="Search our ancient remedies..."
        />
        <Search className="w-4 h-4 absolute left-3.5 top-3 text-text-dim/50" />
      </div>

      <div className="flex flex-row gap-4 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <div className="bg-surface border border-accent/20 px-6 py-4 rounded-lg min-w-[140px] lg:min-w-[160px] flex-1 lg:flex-none">
          <div className="text-[10px] uppercase text-text-dim mb-1">Monthly Sales</div>
          <div className="font-serif text-xl text-accent">₹{currentMonthSales.toFixed(2)}</div>
        </div>
        <div className="bg-surface border border-accent/20 px-6 py-4 rounded-lg min-w-[140px] lg:min-w-[160px] flex-1 lg:flex-none">
          <div className="text-[10px] uppercase text-text-dim mb-1">Pending Orders</div>
          <div className="font-serif text-xl text-accent">{pendingOrders}</div>
        </div>
      </div>
    </header>
  );
}
