import React, { useState } from 'react';
import { useStore } from '../store';
import { Leaf } from 'lucide-react';

export default function Login() {
  const { login } = useStore();
  const [name, setName] = useState('');
  const [role, setRole] = useState<'customer'|'admin'>('customer');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) login(name, role);
  };

  return (
    <div className="flex h-[100dvh] w-screen items-center justify-center bg-bg-deep font-sans p-4">
      <div className="w-full max-w-[400px] bg-surface border border-accent/20 rounded-xl p-8 flex flex-col gap-6 shadow-2xl">
        <div className="text-center">
          <Leaf className="w-12 h-12 text-accent mx-auto mb-4" />
          <h1 className="font-serif text-2xl text-accent uppercase tracking-widest">Herbal Vedha</h1>
          <p className="text-text-dim text-sm mt-2 uppercase tracking-wide">Secure Login</p>
        </div>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-text-dim text-xs uppercase tracking-wide mb-2">Full Name</label>
            <input 
              required
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-surface-light border border-accent/20 rounded p-3 text-sm text-text-main focus:outline-none focus:border-accent"
              placeholder="e.g. Anjali Sharma"
            />
          </div>
          
          <div>
            <label className="block text-text-dim text-xs uppercase tracking-wide mb-2">Role</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  checked={role === 'customer'}
                  onChange={() => setRole('customer')}
                  className="accent-accent"
                />
                <span className="text-sm">Customer</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  checked={role === 'admin'}
                  onChange={() => setRole('admin')}
                  className="accent-accent"
                />
                <span className="text-sm">Admin</span>
              </label>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-accent text-bg-deep font-bold uppercase tracking-widest p-3 rounded mt-4 hover:bg-opacity-90 transition-all"
          >
            Enter Portal
          </button>
        </form>
      </div>
    </div>
  );
}
