import React, { useState } from 'react';
import { useStore } from './store';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ShopView from './components/ShopView';
import OrderHistory from './components/OrderHistory';
import InventoryView from './components/InventoryView';
import QueueView from './components/QueueView';
import SalesReports from './components/SalesReports';

export default function App() {
  const { user } = useStore();
  const [currentView, setCurrentView] = useState('shop');
  const [searchQuery, setSearchQuery] = useState('');

  if (!user) {
    return <Login />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'shop': return <ShopView searchQuery={searchQuery} />;
      case 'my-orders': return <OrderHistory />;
      case 'inventory': return user.role === 'admin' ? <InventoryView /> : <ShopView searchQuery={searchQuery} />;
      case 'queue': return user.role === 'admin' ? <QueueView /> : <ShopView searchQuery={searchQuery} />;
      case 'sales': return user.role === 'admin' ? <SalesReports /> : <ShopView searchQuery={searchQuery} />;
      default: return <ShopView searchQuery={searchQuery} />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-[100dvh] w-screen overflow-hidden bg-bg-deep text-text-main font-sans">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 flex flex-col p-4 md:p-6 overflow-hidden">
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        {renderView()}
      </main>
    </div>
  );
}

