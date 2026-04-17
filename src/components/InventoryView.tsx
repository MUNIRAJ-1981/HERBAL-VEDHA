import React, { useState, useRef } from 'react';
import { useStore } from '../store';
import { Trash2, Plus, UploadCloud } from 'lucide-react';

export default function InventoryView() {
  const { products, addProduct, deleteProduct } = useStore();
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', imageName: '', description: '' });
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProduct.name && newProduct.price) {
      const isUrl = newProduct.imageName.startsWith('http') || newProduct.imageName.startsWith('/uploads');
      addProduct({
        name: newProduct.name,
        price: Number(newProduct.price),
        imageName: isUrl ? newProduct.name : (newProduct.imageName || 'New Product'),
        imageUrl: isUrl ? newProduct.imageName : undefined,
        description: newProduct.description
      });
      setNewProduct({ name: '', price: '', imageName: '', description: '' });
      setShowAddForm(false);
    }
  };

  const uploadFile = async (file: File) => {
    setUploading(true);
    const formData = new FormData();
    formData.append('image', file);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.url) {
        setNewProduct(prev => ({ ...prev, imageName: data.url }));
      }
    } catch (err) {
      console.error('Upload failed:', err);
    } finally {
      setUploading(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      uploadFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="bg-surface border border-accent/20 rounded-xl p-8 flex-1 overflow-y-auto flex flex-col">
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-accent/20">
        <h2 className="font-serif text-2xl text-accent">Inventory Management</h2>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 bg-accent/10 border border-accent text-accent px-4 py-2 hover:bg-accent hover:text-bg-deep transition-all rounded text-xs uppercase tracking-wider font-bold"
        >
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAdd} className="mb-8 p-6 bg-surface-light border border-accent/20 rounded-lg flex flex-col gap-4 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase text-text-dim mb-1">Product Name</label>
              <input required type="text" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full bg-bg-deep border border-accent/20 rounded p-2 text-sm focus:border-accent outline-none" />
            </div>
            <div>
              <label className="block text-xs uppercase text-text-dim mb-1">Price (₹)</label>
              <input required type="number" min="0" step="0.01" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} className="w-full bg-bg-deep border border-accent/20 rounded p-2 text-sm focus:border-accent outline-none" />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-xs uppercase text-text-dim mb-1">Product Image</label>
              <div 
                className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center transition-colors cursor-pointer ${dragActive ? 'border-accent bg-accent/5' : 'border-accent/20 hover:border-accent/50'}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      uploadFile(e.target.files[0]);
                    }
                  }} 
                />
                
                {uploading ? (
                  <div className="text-accent text-sm animate-pulse">Uploading...</div>
                ) : newProduct.imageName.startsWith('/uploads') || newProduct.imageName.startsWith('http') ? (
                  <div className="flex flex-col items-center">
                    <img src={newProduct.imageName} alt="Preview" className="h-16 object-contain mb-2 rounded" />
                    <span className="text-xs text-text-dim">Click or drag to replace</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-text-dim">
                    <UploadCloud className="w-8 h-8 mb-2 opacity-50" />
                    <span className="text-sm">Drag and drop an image here</span>
                    <span className="text-xs opacity-70 mt-1">or click to browse</span>
                  </div>
                )}
              </div>
              <div className="mt-2 text-xs uppercase text-text-dim mb-1">Or paste image URL / placeholder text:</div>
              <input type="text" value={newProduct.imageName} onChange={e => setNewProduct({...newProduct, imageName: e.target.value})} className="w-full bg-bg-deep border border-accent/20 rounded p-2 text-sm focus:border-accent outline-none" placeholder="https://..." />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs uppercase text-text-dim mb-1">Description</label>
              <input type="text" value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} className="w-full bg-bg-deep border border-accent/20 rounded p-2 text-sm focus:border-accent outline-none" />
            </div>
          </div>
          <button type="submit" className="self-end bg-accent text-bg-deep px-6 py-2 rounded text-xs uppercase tracking-wide font-bold hover:opacity-90">Save Product</button>
        </form>
      )}

      <div className="flex-1 overflow-y-auto pr-2">
        <div className="w-full overflow-x-auto pb-4">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="border-b border-accent/20 text-text-dim text-[11px] uppercase tracking-wider">
              <th className="pb-3 px-4 font-normal">Product Image</th>
              <th className="pb-3 px-4 font-normal">Name & Desc</th>
              <th className="pb-3 px-4 font-normal">Price</th>
              <th className="pb-3 px-4 font-normal text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="border-b border-accent/5 hover:bg-surface-light/50 transition-colors">
                <td className="py-4 px-4 w-[120px]">
                  {p.imageUrl ? (
                    <img src={p.imageUrl} alt={p.name} className="w-16 h-16 object-cover rounded opacity-80" referrerPolicy="no-referrer" />
                  ) : (
                    <div className="w-16 h-16 bg-[#080C0A] flex items-center justify-center text-[8px] text-accent/60 italic text-center leading-tight rounded">
                      {p.imageName}
                    </div>
                  )}
                </td>
                <td className="py-4 px-4">
                  <div className="font-serif text-[15px] text-text-main">{p.name}</div>
                  <div className="text-xs text-text-dim mt-1">{p.description}</div>
                </td>
                <td className="py-4 px-4 font-mono text-accent">₹{p.price.toFixed(2)}</td>
                <td className="py-4 px-4 text-right">
                  <button onClick={() => deleteProduct(p.id)} className="text-[#8B4A4A] p-2 hover:bg-[#8B4A4A]/10 rounded transition-colors" title="Delete Product">
                    <Trash2 className="w-4 h-4 inline" />
                  </button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={4} className="py-8 text-center text-text-dim italic">Inventory is empty.</td>
              </tr>
            )}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
}
