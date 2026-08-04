import React, { useState } from 'react';
import { InventoryItem } from '../../types';
import { Package, Bike, AlertTriangle, Plus, Search, Layers } from 'lucide-react';

interface InventoryModuleProps {
  inventory: InventoryItem[];
  onUpdateStock: (itemId: string, newStock: number) => void;
  onAddItem: (newItem: InventoryItem) => void;
}

export const InventoryModule: React.FC<InventoryModuleProps> = ({
  inventory,
  onUpdateStock,
  onAddItem,
}) => {
  const [filterCategory, setFilterCategory] = useState<'Todos' | 'Refacciones' | 'Motos Nuevas' | 'Insumos / Aceites'>('Todos');
  const [search, setSearch] = useState('');

  // Modal State for New Product
  const [showModal, setShowModal] = useState(false);
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<'Refacciones' | 'Motos Nuevas' | 'Insumos / Aceites'>('Refacciones');
  const [stock, setStock] = useState(5);
  const [minStock, setMinStock] = useState(2);
  const [price, setPrice] = useState(250);
  const [cost, setCost] = useState(150);
  const [vinSerial, setVinSerial] = useState('');

  const filteredItems = inventory.filter((item) => {
    const matchesCat = filterCategory === 'Todos' || item.category === filterCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.code.toLowerCase().includes(search.toLowerCase()) ||
      (item.vinSerial && item.vinSerial.toLowerCase().includes(search.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !code) return;

    const newItem: InventoryItem = {
      id: `INV-${Date.now()}`,
      code,
      name,
      category,
      stock: Number(stock),
      minStock: Number(minStock),
      price: Number(price),
      cost: Number(cost),
      vinSerial: category === 'Motos Nuevas' ? vinSerial : undefined,
    };

    onAddItem(newItem);
    setShowModal(false);
    setCode('');
    setName('');
    setVinSerial('');
  };

  return (
    <div className="w-full space-y-6">
      <div className="border-b border-white/10 pb-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-sm font-black text-white uppercase italic tracking-wider flex items-center gap-2">
          <Package className="w-5 h-5 text-[#FF4500]" /> Inventario Global, Refacciones & Motos Nuevas
        </h2>

        <button
          onClick={() => setShowModal(true)}
          className="bg-[#FF4500] hover:bg-white hover:text-black text-black px-4 py-2 text-xs font-black uppercase tracking-wider cursor-pointer flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-4 h-4" /> Nuevo Producto / Moto
        </button>
      </div>

      {/* Category Tabs & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex bg-black border border-white/10 p-1 text-xs font-bold">
          {(['Todos', 'Refacciones', 'Motos Nuevas', 'Insumos / Aceites'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
                filterCategory === cat ? 'bg-[#FF4500] text-black' : 'text-white/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative flex-1 max-w-xs">
          <Search className="w-4 h-4 text-white/40 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Buscar código, nombre o VIN..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-black border border-white/10 focus:border-[#FF4500] pl-9 pr-3 py-2 text-xs text-white outline-none"
          />
        </div>
      </div>

      {/* Full Width Table */}
      <div className="w-full overflow-x-auto border border-white/10 bg-black">
        <table className="w-full text-left text-xs text-white">
          <thead className="bg-white/5 text-white/50 uppercase text-[10px] font-bold tracking-widest border-b border-white/10">
            <tr>
              <th className="py-2.5 px-3">Código</th>
              <th className="py-2.5 px-3">Nombre / Modelo</th>
              <th className="py-2.5 px-3">Categoría</th>
              <th className="py-2.5 px-3">Serie / VIN (Motos)</th>
              <th className="py-2.5 px-3 text-center">Stock / Mínimo</th>
              <th className="py-2.5 px-3 text-right">Precio Venta</th>
              <th className="py-2.5 px-3 text-center">Ajuste Rápido</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredItems.map((item) => {
              const isLowStock = item.stock <= item.minStock;

              return (
                <tr key={item.id} className="hover:bg-white/5">
                  <td className="py-2.5 px-3 font-mono text-white/50 text-[11px]">{item.code}</td>
                  <td className="py-2.5 px-3 font-bold text-white">{item.name}</td>
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 text-[9px] font-black uppercase tracking-wider bg-white/5 text-white/80 border border-white/10">
                      {item.category}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 font-mono text-white/50 text-[11px]">
                    {item.vinSerial ? <span className="text-amber-400 font-bold">{item.vinSerial}</span> : '-'}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <span className={`font-black italic text-sm ${isLowStock ? 'text-amber-400 flex items-center justify-center gap-1' : 'text-white'}`}>
                      {isLowStock && <AlertTriangle className="w-3.5 h-3.5" />}
                      {item.stock} / {item.minStock}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right font-black italic text-[#FF4500] text-sm">${item.price.toFixed(2)}</td>
                  <td className="py-2.5 px-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => onUpdateStock(item.id, Math.max(0, item.stock - 1))}
                        className="bg-white/10 hover:bg-white/20 text-white px-2 py-0.5 font-black cursor-pointer"
                      >
                        -
                      </button>
                      <button
                        onClick={() => onUpdateStock(item.id, item.stock + 1)}
                        className="bg-white/10 hover:bg-white/20 text-white px-2 py-0.5 font-black cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add Product Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleCreateProduct} className="bg-black border border-white/10 p-6 w-full max-w-md space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-[#FF4500] border-b border-white/10 pb-2">
              Agregar Nuevo Producto o Motocicleta
            </h3>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Categoría</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-black border border-white/10 focus:border-[#FF4500] px-3 py-1.5 text-xs text-white outline-none"
              >
                <option value="Refacciones" className="bg-black text-white">Refacciones</option>
                <option value="Insumos / Aceites" className="bg-black text-white">Insumos / Aceites</option>
                <option value="Motos Nuevas" className="bg-black text-white">Motos Nuevas</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Código</label>
                <input
                  type="text"
                  required
                  placeholder="REF-900"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full bg-black border border-white/10 px-3 py-1.5 text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Nombre / Descripción</label>
                <input
                  type="text"
                  required
                  placeholder="Filtro de Aceite..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black border border-white/10 px-3 py-1.5 text-xs text-white outline-none"
                />
              </div>
            </div>

            {category === 'Motos Nuevas' && (
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Número de Serie / VIN (Motos)</label>
                <input
                  type="text"
                  placeholder="3N1AB7AP..."
                  value={vinSerial}
                  onChange={(e) => setVinSerial(e.target.value)}
                  className="w-full bg-black border border-white/10 px-3 py-1.5 text-xs text-white outline-none"
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Stock Inicial</label>
                <input
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(Number(e.target.value))}
                  className="w-full bg-black border border-white/10 px-3 py-1.5 text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Stock Mínimo Alerta</label>
                <input
                  type="number"
                  value={minStock}
                  onChange={(e) => setMinStock(Number(e.target.value))}
                  className="w-full bg-black border border-white/10 px-3 py-1.5 text-xs text-white outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Precio Venta ($)</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full bg-black border border-white/10 px-3 py-1.5 text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Costo ($)</label>
                <input
                  type="number"
                  value={cost}
                  onChange={(e) => setCost(Number(e.target.value))}
                  className="w-full bg-black border border-white/10 px-3 py-1.5 text-xs text-white outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="bg-[#FF4500] hover:bg-white hover:text-black text-black px-4 py-1.5 text-xs font-black uppercase tracking-wider transition-colors"
              >
                Guardar Producto
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
