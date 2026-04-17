import React from 'react';
import { useStore } from '../store';
import { Product } from '../types';
import { QrCode, Trash2, ShieldCheck, Leaf } from 'lucide-react';

interface ShopViewProps {
  searchQuery: string;
}

export default function ShopView({ searchQuery }: ShopViewProps) {
  const { products, cart, addToCart, removeFromCart, clearCart, placeOrder } = useStore();

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-[1fr_320px] gap-6 flex-1 min-h-0 overflow-y-auto lg:overflow-hidden">
      
      {/* Product Menu */}
      <section className="bg-surface border border-accent/20 rounded-xl p-4 md:p-6 grid grid-cols-2 md:grid-cols-3 gap-4 lg:overflow-y-auto content-start shrink-0 lg:shrink">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-surface-light border border-transparent hover:border-accent/30 transition-colors p-3 rounded-lg text-center flex flex-col group">
            {product.imageUrl ? (
              <div className="w-full aspect-square bg-[#080C0A] rounded mb-3 overflow-hidden relative">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-deep to-transparent opacity-50 pointer-events-none"></div>
              </div>
            ) : (
              <div className="w-full aspect-square bg-[#080C0A] rounded flex flex-col items-center justify-center text-accent/60 italic text-xs mb-3 group-hover:bg-[#060907] transition-colors relative overflow-hidden">
                <Leaf className="w-6 h-6 mb-2 opacity-50" />
                {product.imageName}
                {/* Decorative gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent pointer-events-none"></div>
              </div>
            )}
            <div className="font-serif text-[15px] mb-1">{product.name}</div>
            <div className="text-accent font-bold text-[13px] mb-2 mt-auto">₹{product.price.toFixed(2)}</div>
            <button 
              onClick={() => addToCart(product)}
              className="mt-2 w-full py-1.5 border border-accent text-accent text-[11px] uppercase tracking-wider hover:bg-accent hover:text-bg-deep transition-all"
            >
              Add to Cart
            </button>
          </div>
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-full pt-10 text-center text-text-dim text-sm italic">
            No ancient remedies found for "{searchQuery}".
          </div>
        )}
      </section>

      {/* Cart Panel */}
      <aside className="bg-surface border border-accent/20 rounded-xl p-4 md:p-6 flex flex-col shrink-0 lg:shrink h-auto lg:h-full">
        <div className="font-serif text-lg mb-5 pb-2 border-b border-accent/20 flex justify-between items-center whitespace-nowrap">
          Your Selection
          {cart.length > 0 && (
             <button onClick={clearCart} className="text-[11px] uppercase tracking-wider text-[#8B4A4A] flex flex-row items-center gap-1 hover:opacity-80">
               <Trash2 className="w-3 h-3"/> Clear
             </button>
          )}
        </div>
        
        <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-2">
          {cart.length === 0 ? (
            <div className="text-text-dim italic text-center text-sm mt-10">Cart is empty</div>
          ) : (
            cart.map(item => (
              <div key={item.product.id} className="flex justify-between items-start text-[13px]">
                <div className="flex flex-col">
                  <span>{item.quantity}x {item.product.name}</span>
                  <button onClick={() => removeFromCart(item.product.id)} className="text-[#8B4A4A] text-[10px] text-left mt-1 uppercase w-fit hover:underline">Remove</button>
                </div>
                <span className="text-accent">₹{(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <>
            <div className="mt-4 pt-3 border-t border-accent/20">
              <div className="flex justify-between font-bold text-[13px]">
                <span>Total (Tax Free)</span>
                <span className="text-accent text-lg">₹{cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-surface-light rounded-lg text-center relative overflow-hidden group">
              <ShieldCheck className="absolute -right-4 -bottom-4 w-20 h-20 text-bg-deep opacity-30 group-hover:scale-110 transition-transform" />
              <div className="text-[10px] uppercase text-text-dim mb-3 relative z-10">Scan to Pay Securely</div>
              <div className="w-[120px] h-[120px] bg-white mx-auto mb-3 flex items-center justify-center p-2 relative z-10">
                <QrCode className="w-full h-full text-bg-deep" />
              </div>
              <div className="text-[10px] text-text-dim relative z-10">UPI ID: herbalvedha@pay</div>
            </div>

            <button 
              onClick={placeOrder}
              className="mt-4 w-full bg-accent text-bg-deep font-bold uppercase tracking-widest p-3.5 rounded hover:bg-opacity-90 transition-all font-sans text-sm"
            >
              Finalize Order
            </button>
          </>
        )}
      </aside>
    </div>
  );
}
