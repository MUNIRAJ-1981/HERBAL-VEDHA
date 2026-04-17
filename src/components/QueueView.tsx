import React from 'react';
import { useStore } from '../store';
import { CheckCircle, XCircle } from 'lucide-react';

export default function QueueView() {
  const { orders, updateOrderStatus, clearOrders } = useStore();

  return (
    <div className="bg-surface border border-accent/20 rounded-xl p-8 flex-1 overflow-y-auto">
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-accent/20">
        <h2 className="font-serif text-2xl text-accent">Order Queue</h2>
        {orders.length > 0 && (
          <button 
            onClick={clearOrders}
            className="flex items-center gap-2 bg-[#8B4A4A]/10 border border-[#8B4A4A] text-[#8B4A4A] px-4 py-2 hover:bg-[#8B4A4A] hover:text-bg-deep transition-all rounded text-xs uppercase tracking-wider font-bold"
          >
            Clear All Orders
          </button>
        )}
      </div>
      
      {orders.length === 0 ? (
        <div className="text-text-dim italic">No orders in the system.</div>
      ) : (
        <div className="w-full overflow-x-auto pb-4">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="border-b border-accent/20 text-text-dim text-[11px] uppercase tracking-wider">
              <th className="pb-3 px-4 font-normal">Order ID</th>
              <th className="pb-3 px-4 font-normal">Customer</th>
              <th className="pb-3 px-4 font-normal">Items</th>
              <th className="pb-3 px-4 font-normal">Total</th>
              <th className="pb-3 px-4 font-normal text-center">Status</th>
              <th className="pb-3 px-4 font-normal text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id} className="border-b border-accent/5 hover:bg-surface-light/50 transition-colors">
                <td className="py-4 px-4 font-mono text-text-dim text-xs">{order.id}</td>
                <td className="py-4 px-4 text-sm">{order.userName}</td>
                <td className="py-4 px-4 text-xs text-text-dim max-w-[200px] truncate">
                  {order.items.map(i => `${i.quantity}x ${i.product.name}`).join(', ')}
                </td>
                <td className="py-4 px-4 text-accent text-sm">₹{order.total.toFixed(2)}</td>
                <td className="py-4 px-4 text-center">
                  <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded ${
                    order.status === 'Completed' ? 'bg-accent/20 text-accent' :
                    order.status === 'Cancelled' ? 'bg-[#8B4A4A]/20 text-[#8B4A4A]' :
                    'bg-white/10 text-white'
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  {order.status === 'Pending' && (
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => updateOrderStatus(order.id, 'Completed')}
                        className="text-accent p-1.5 hover:bg-accent/10 rounded transition-colors"
                        title="Mark Completed"
                      >
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                        className="text-[#8B4A4A] p-1.5 hover:bg-[#8B4A4A]/10 rounded transition-colors"
                        title="Cancel Order"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      )}
    </div>
  );
}
