import React from 'react';
import { useStore } from '../store';
import { Leaf, LogOut, ShoppingBag, Store, ClipboardList, TrendingUp, PackageSearch, Users } from 'lucide-react';

interface SidebarProps {
  currentView: string;
  setView: (view: string) => void;
}

export default function Sidebar({ currentView, setView }: SidebarProps) {
  const { user, logout } = useStore();
  const isAdmin = user?.role === 'admin';

  const NavItem = ({ id, label, icon: Icon, hideLabelOnMobile = false }: { id: string, label: string, icon: any, hideLabelOnMobile?: boolean }) => (
    <button
      onClick={() => setView(id)}
      className={`shrink-0 md:w-full text-center md:text-left px-5 md:px-8 py-3.5 md:py-3 text-[11px] md:text-[13px] uppercase tracking-[1px] flex items-center justify-center md:justify-start gap-2.5 transition-colors ${
        currentView === id 
          ? 'text-accent bg-gradient-to-t md:bg-gradient-to-r md:from-accent/10 from-accent/5 to-transparent border-b-[3px] md:border-b-0 md:border-l-[3px] border-accent' 
          : 'text-text-dim hover:text-text-main border-b-[3px] md:border-b-0 md:border-l-[3px] border-transparent'
      }`}
    >
      <Icon className="w-4 h-4 md:w-4 md:h-4" />
      <span className={hideLabelOnMobile ? 'hidden md:inline' : 'inline whitespace-nowrap'}>{label}</span>
    </button>
  );

  return (
    <aside className="w-full md:w-[240px] bg-surface flex flex-col md:py-8 border-b md:border-r md:border-b-0 border-accent/20 shrink-0 h-auto md:h-full z-10 transition-all">
      <div className="px-4 py-3 md:px-8 md:pb-10 flex items-center justify-between md:justify-start">
        <h1 className="font-serif text-lg md:text-2xl text-accent tracking-[1px] uppercase flex items-center gap-2">
          <Leaf className="w-5 h-5 md:w-6 md:h-6 shrink-0" />
          <span>Herbal<span className="hidden md:inline"><br/></span><span className="md:hidden"> </span>Vedha</span>
        </h1>
        
        <div className="flex md:hidden items-center gap-4 text-[11px] uppercase tracking-wider text-text-dim">
           <span className="flex items-center gap-2 font-bold"><Users className="w-3 h-3 text-accent"/> {user?.name}</span>
           <button onClick={logout} className="text-[#8B4A4A] hover:bg-[#8B4A4A]/10 p-1.5 rounded transition-all"><LogOut className="w-4 h-4"/></button>
        </div>
      </div>

      <nav className="flex flex-row md:flex-col overflow-x-auto md:overflow-y-auto w-full no-scrollbar border-t border-accent/10 md:border-t-0" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <NavItem id="shop" label="Shop Menu" icon={Store} hideLabelOnMobile />
        {user?.role === 'customer' && <NavItem id="my-orders" label="Order History" icon={ShoppingBag} hideLabelOnMobile />}
        
        {isAdmin && (
          <>
            <div className="hidden md:block mt-10 px-8 mb-2 text-[10px] uppercase text-accent/60 tracking-wider">Admin Tools</div>
            <div className="md:hidden w-px bg-accent/20 mx-1 my-2 shrink-0" />
            <NavItem id="inventory" label="Inventory" icon={PackageSearch} />
            <NavItem id="sales" label="Reports" icon={TrendingUp} />
            <NavItem id="queue" label="Orders" icon={ClipboardList} />
          </>
        )}
      </nav>

      <div className="hidden md:flex mt-auto px-8 pt-4 text-[11px] text-text-dim border-t border-accent/20 flex-col gap-4">
        <div className="flex items-center gap-2">
          <Users className="w-3 h-3" />
          <span>{user?.name} ({user?.role})</span>
        </div>
        <button 
          onClick={logout}
          className="flex items-center gap-2 text-[#8B4A4A] hover:opacity-80 transition-opacity uppercase font-bold tracking-widest w-fit"
        >
          <LogOut className="w-3 h-3" />
          LOGOUT
        </button>
        <div className="opacity-50 mt-1">v2.0.4 Premium</div>
      </div>
    </aside>
  );
}
