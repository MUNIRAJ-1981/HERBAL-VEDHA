import React from 'react';
import { useStore } from '../store';
import { BarChart3, TrendingUp, Calendar } from 'lucide-react';

export default function SalesReports() {
  const { orders } = useStore();

  const completedOrders = orders.filter(o => o.status === 'Completed');
  const totalSales = completedOrders.reduce((sum, o) => sum + o.total, 0);
  
  const currentMonthSales = completedOrders
    .filter(o => new Date(o.date).getMonth() === new Date().getMonth())
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="bg-surface border border-accent/20 rounded-xl p-8 flex-1 overflow-y-auto">
      <h2 className="font-serif text-2xl mb-6 pb-4 border-b border-accent/20 text-accent flex items-center gap-2">
        <BarChart3 className="w-6 h-6" />
        Sales & Reports
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-surface-light border border-accent/20 p-6 rounded-lg flex items-center gap-6">
          <div className="p-4 bg-accent/10 rounded-full shrink-0">
            <TrendingUp className="w-8 h-8 text-accent" />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-text-dim mb-1">Total Lifetime Sales</div>
            <div className="font-serif text-3xl text-accent">₹{totalSales.toFixed(2)}</div>
          </div>
        </div>
        
        <div className="bg-surface-light border border-accent/20 p-6 rounded-lg flex items-center gap-6">
          <div className="p-4 bg-accent/10 rounded-full shrink-0">
            <Calendar className="w-8 h-8 text-accent" />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-text-dim mb-1">This Month</div>
            <div className="font-serif text-3xl text-accent">₹{currentMonthSales.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <h3 className="font-serif text-lg mb-4 text-accent">Recent Transactions</h3>
      <div className="w-full overflow-x-auto pb-4">
        <table className="w-full min-w-[500px] text-left border-collapse">
          <thead>
            <tr className="border-b border-accent/20 text-text-dim text-[11px] uppercase tracking-wider">
            <th className="pb-3 px-4 font-normal">Date</th>
            <th className="pb-3 px-4 font-normal">Order ID</th>
            <th className="pb-3 px-4 font-normal">Customer</th>
            <th className="pb-3 px-4 font-normal text-right">Amount</th>
          </tr>
        </thead>
        <tbody>
          {completedOrders.length === 0 ? (
            <tr>
              <td colSpan={4} className="py-8 text-center text-text-dim italic">No sales recorded yet.</td>
            </tr>
          ) : (
            completedOrders.slice(0, 50).map(order => (
              <tr key={order.id} className="border-b border-accent/5 hover:bg-surface-light/50 transition-colors">
                <td className="py-4 px-4 text-xs text-text-dim">{new Date(order.date).toLocaleDateString()}</td>
                <td className="py-4 px-4 font-mono text-text-dim text-xs">{order.id}</td>
                <td className="py-4 px-4 text-sm">{order.userName}</td>
                <td className="py-4 px-4 text-accent text-sm text-right">₹{order.total.toFixed(2)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>
    </div>
  );
}
