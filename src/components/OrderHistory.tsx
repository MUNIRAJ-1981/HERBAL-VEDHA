import React from 'react';
import { useStore } from '../store';

export default function OrderHistory() {
  const { user, orders } = useStore();
  
  const myOrders = orders.filter(o => o.userId === user?.id);

  return (
    <div className="bg-surface border border-accent/20 rounded-xl p-8 flex-1 overflow-y-auto">
      <h2 className="font-serif text-2xl mb-6 pb-4 border-b border-accent/20 text-accent">Order History</h2>
      
      {myOrders.length === 0 ? (
        <div className="text-text-dim italic">No past orders found.</div>
      ) : (
        <div className="flex flex-col gap-6">
          {myOrders.map(order => (
            <div key={order.id} className="bg-surface-light border border-accent/10 rounded-lg p-6">
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-accent/10">
                <div className="text-text-dim text-xs uppercase tracking-wider">
                  Order ID: <span className="text-text-main font-mono">{order.id}</span>
                </div>
                <div className={`text-xs uppercase font-bold tracking-wider px-2 py-1 rounded ${
                  order.status === 'Completed' ? 'bg-accent/20 text-accent' :
                  order.status === 'Cancelled' ? 'bg-[#8B4A4A]/20 text-[#8B4A4A]' :
                  'bg-white/10 text-white'
                }`}>
                  {order.status}
                </div>
              </div>
              
              <div className="flex flex-col gap-2 mb-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span>{item.quantity}x {item.product.name}</span>
                    <span className="text-text-dim">₹{(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-between items-center pt-3 border-t border-accent/10 font-bold">
                <span className="text-xs uppercase text-text-dim tracking-wider">Total Amount</span>
                <span className="text-accent text-lg">₹{order.total.toFixed(2)}</span>
              </div>
              <div className="text-[10px] text-text-dim mt-2 text-right">
                {new Date(order.date).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
