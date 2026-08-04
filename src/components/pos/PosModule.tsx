import React, { useState } from 'react';
import { ServiceOrder, InventoryItem, Employee, SalesTransaction } from '../../types';
import {
  PlusCircle,
  ShoppingCart,
  CheckCircle2,
  Send,
  Printer,
  X,
  Fuel,
  Wrench,
  Search,
  DollarSign,
  UserCheck,
} from 'lucide-react';

interface PosModuleProps {
  mode: 'reception' | 'counter';
  inventory: InventoryItem[];
  employees: Employee[];
  onCreateOrder: (newOrder: ServiceOrder) => void;
  onRecordSale: (sale: SalesTransaction) => void;
  onPrintTicket: (order?: ServiceOrder, sale?: SalesTransaction) => void;
}

export const PosModule: React.FC<PosModuleProps> = ({
  mode,
  inventory,
  employees,
  onCreateOrder,
  onRecordSale,
  onPrintTicket,
}) => {
  // Mode 1: Reception Form state
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [brand, setBrand] = useState('Italika');
  const [model, setModel] = useState('FT150');
  const [year, setYear] = useState(2025);
  const [vin, setVin] = useState('');
  const [licensePlate, setLicensePlate] = useState('');
  const [mileage, setMileage] = useState(5000);
  const [fuelLevel, setFuelLevel] = useState(50);
  const [assignedMechanicId, setAssignedMechanicId] = useState('EMP-02');

  // Checklist
  const [damageCheck, setDamageCheck] = useState({
    scratchesFront: false,
    scratchesRear: false,
    scratchesLeft: false,
    scratchesRight: false,
    missingMirrors: false,
    brokenLights: false,
    flatTires: false,
    notes: '',
  });

  const [signature, setSignature] = useState('');
  const [createdOrderAlert, setCreatedOrderAlert] = useState<ServiceOrder | null>(null);

  // Mode 2: POS Cart state
  const [cart, setCart] = useState<{ item: InventoryItem; qty: number }[]>([]);
  const [posSearch, setPosSearch] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Efectivo' | 'Transferencia' | 'Tarjeta'>('Efectivo');

  // Mechanics filter
  const mechanics = employees.filter((e) => e.role.includes('Mecánico') || e.role.includes('Técnico') || e.role.includes('Auxiliar'));

  // Handle New Order Submission
  const handleCreateOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone || !model) return;

    const mechanicObj = employees.find((e) => e.id === assignedMechanicId);

    const newOrder: ServiceOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      clientName,
      clientPhone,
      brand,
      model,
      year: Number(year),
      vin: vin || `VIN${Math.floor(Math.random() * 900000)}`,
      licensePlate: licensePlate || 'SIN-PLACA',
      mileage: Number(mileage),
      fuelLevel,
      damageCheck,
      clientSignature: signature || `${clientName} (Firma Digital)`,
      receptionDate: new Date().toISOString().slice(0, 16).replace('T', ' '),
      estimatedDeliveryDate: new Date(Date.now() + 86400000).toISOString().slice(0, 16).replace('T', ' '),
      status: 'Recibida',
      assignedMechanicId,
      assignedMechanicName: mechanicObj?.name || 'Mecánico de Turno',
      items: [
        {
          id: `I-${Math.random()}`,
          code: 'MO-DIAG',
          description: 'Recepción y Diagnóstico General',
          quantity: 1,
          unitPrice: 150,
          total: 150,
          isLabor: true,
        },
      ],
      laborCost: 150,
      partsCost: 0,
      totalCost: 150,
      isPaid: false,
      totalMinutesSpent: 0,
      isTimerRunning: false,
    };

    onCreateOrder(newOrder);
    setCreatedOrderAlert(newOrder);

    // Reset Form
    setClientName('');
    setClientPhone('');
    setVin('');
    setLicensePlate('');
    setSignature('');
  };

  // Cart Functions
  const addToCart = (item: InventoryItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) => (i.item.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { item, qty: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.item.id !== itemId));
  };

  const cartTotal = cart.reduce((acc, c) => acc + c.item.price * c.qty, 0);

  const handleCompletePosSale = () => {
    if (cart.length === 0) return;

    const sale: SalesTransaction = {
      id: `VTA-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      type: 'Venta Mostrador',
      items: cart.map((c) => ({
        code: c.item.code,
        name: c.item.name,
        qty: c.qty,
        unitPrice: c.item.price,
        total: c.item.price * c.qty,
      })),
      total: cartTotal,
      paymentMethod,
      staffName: 'David Castillo',
    };

    onRecordSale(sale);
    onPrintTicket(undefined, sale);
    setCart([]);
  };

  // WhatsApp Message Generator Link
  const getWhatsAppLink = (order: ServiceOrder) => {
    const text = encodeURIComponent(
      `Hola ${order.clientName}, su motocicleta ${order.brand} ${order.model} (Placas: ${order.licensePlate}) ha sido ingresada correctamente a Moto Servicio Ray 27. Folio: ${order.id}. Raymundo Gómez le mantendrá informado.`
    );
    return `https://wa.me/52${order.clientPhone.replace(/\D/g, '')}?text=${text}`;
  };

  if (mode === 'reception') {
    return (
      <div className="w-full space-y-6">
        {/* Success Alert Banner with WhatsApp link & Ticket Print */}
        {createdOrderAlert && (
          <div className="w-full bg-emerald-950/60 border border-emerald-800 p-4 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-extrabold text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Orden Registrada Con Éxito: #{createdOrderAlert.id}
              </p>
              <p className="text-xs text-gray-300 mt-0.5">
                Cliente: {createdOrderAlert.clientName} | Moto: {createdOrderAlert.brand} {createdOrderAlert.model}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={getWhatsAppLink(createdOrderAlert)}
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded text-xs font-bold flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" /> Avisar por WhatsApp
              </a>
              <button
                onClick={() => onPrintTicket(createdOrderAlert)}
                className="bg-[#FF4500] hover:bg-white hover:text-black text-black px-3 py-1.5 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Printer className="w-3.5 h-3.5" /> Ticket Recepción (80mm)
              </button>
              <button
                onClick={() => setCreatedOrderAlert(null)}
                className="text-white/60 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Reception Digital Form */}
        <form onSubmit={handleCreateOrderSubmit} className="w-full space-y-6">
          <div className="border-b border-white/10 pb-3 flex items-center justify-between">
            <h2 className="text-sm font-black text-white uppercase italic tracking-wider flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-[#FF4500]" /> Recepción Digital de Unidad
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Column 1: Client Data */}
            <div className="space-y-4">
              <h3 className="text-xs font-black uppercase text-[#FF4500] tracking-widest border-b border-white/10 pb-1">
                1. Datos del Cliente
              </h3>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Nombre Completo *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Roberto Mendoza"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-black border border-white/10 focus:border-[#FF4500] px-3 py-2 text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Teléfono WhatsApp *</label>
                <input
                  type="tel"
                  required
                  placeholder="5512345678"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full bg-black border border-white/10 focus:border-[#FF4500] px-3 py-2 text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Mecánico Asignado</label>
                <select
                  value={assignedMechanicId}
                  onChange={(e) => setAssignedMechanicId(e.target.value)}
                  className="w-full bg-black border border-white/10 focus:border-[#FF4500] px-3 py-2 text-xs text-white outline-none"
                >
                  {mechanics.map((m) => (
                    <option key={m.id} value={m.id} className="bg-black text-white">
                      {m.name} ({m.role})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Column 2: Bike Specs */}
            <div className="space-y-4">
              <h3 className="text-xs font-black uppercase text-[#FF4500] tracking-widest border-b border-white/10 pb-1">
                2. Datos de la Motocicleta
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Marca</label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full bg-black border border-white/10 px-3 py-2 text-xs text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Modelo</label>
                  <input
                    type="text"
                    required
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full bg-black border border-white/10 px-3 py-2 text-xs text-white outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Año</label>
                  <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="w-full bg-black border border-white/10 px-3 py-2 text-xs text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Placas</label>
                  <input
                    type="text"
                    placeholder="7B9XY"
                    value={licensePlate}
                    onChange={(e) => setLicensePlate(e.target.value)}
                    className="w-full bg-black border border-white/10 px-3 py-2 text-xs text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">KM</label>
                  <input
                    type="number"
                    value={mileage}
                    onChange={(e) => setMileage(Number(e.target.value))}
                    className="w-full bg-black border border-white/10 px-3 py-2 text-xs text-white outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Número VIN / Serie</label>
                <input
                  type="text"
                  placeholder="3N1AB7AP4PL283111"
                  value={vin}
                  onChange={(e) => setVin(e.target.value)}
                  className="w-full bg-black border border-white/10 px-3 py-2 text-xs text-white outline-none"
                />
              </div>
              <div>
                <div className="flex justify-between items-center text-xs text-white/50 mb-1">
                  <span className="flex items-center gap-1 font-bold uppercase text-[10px]"><Fuel className="w-3.5 h-3.5 text-amber-500" /> Nivel Gasolina</span>
                  <span className="font-black italic text-white">{fuelLevel}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="10"
                  value={fuelLevel}
                  onChange={(e) => setFuelLevel(Number(e.target.value))}
                  className="w-full accent-[#FF4500] bg-white/10 cursor-pointer"
                />
              </div>
            </div>

            {/* Column 3: Checklist & Digital Signature */}
            <div className="space-y-4">
              <h3 className="text-xs font-black uppercase text-[#FF4500] tracking-widest border-b border-white/10 pb-1">
                3. Checklist & Firma
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs text-white/80">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={damageCheck.scratchesFront}
                    onChange={(e) => setDamageCheck({ ...damageCheck, scratchesFront: e.target.checked })}
                    className="accent-[#FF4500]"
                  />
                  <span>Rayones Frontal</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={damageCheck.scratchesLeft}
                    onChange={(e) => setDamageCheck({ ...damageCheck, scratchesLeft: e.target.checked })}
                    className="accent-[#FF4500]"
                  />
                  <span>Rayones Izq</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={damageCheck.scratchesRight}
                    onChange={(e) => setDamageCheck({ ...damageCheck, scratchesRight: e.target.checked })}
                    className="accent-[#FF4500]"
                  />
                  <span>Rayones Der</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={damageCheck.missingMirrors}
                    onChange={(e) => setDamageCheck({ ...damageCheck, missingMirrors: e.target.checked })}
                    className="accent-[#FF4500]"
                  />
                  <span>Faltan Espejos</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={damageCheck.brokenLights}
                    onChange={(e) => setDamageCheck({ ...damageCheck, brokenLights: e.target.checked })}
                    className="accent-[#FF4500]"
                  />
                  <span>Luces Dañadas</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={damageCheck.flatTires}
                    onChange={(e) => setDamageCheck({ ...damageCheck, flatTires: e.target.checked })}
                    className="accent-[#FF4500]"
                  />
                  <span>Llanta Ponchada</span>
                </label>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Observaciones</label>
                <input
                  type="text"
                  placeholder="Casco dejado, rayón leve en tanque..."
                  value={damageCheck.notes}
                  onChange={(e) => setDamageCheck({ ...damageCheck, notes: e.target.value })}
                  className="w-full bg-black border border-white/10 px-3 py-1.5 text-xs text-white outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">Firma Digital Cliente</label>
                <input
                  type="text"
                  placeholder="Escriba nombre o firma"
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  className="w-full bg-black border border-white/10 focus:border-[#FF4500] px-3 py-2 text-xs text-white outline-none font-serif italic"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#FF4500] hover:bg-white hover:text-black text-black font-black py-3.5 text-xs uppercase tracking-widest transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-5 h-5" /> Registrar Orden de Servicio & Generar Ticket
          </button>
        </form>
      </div>
    );
  }

  // Counter POS Mode
  const filteredInventory = inventory.filter(
    (i) => i.name.toLowerCase().includes(posSearch.toLowerCase()) || i.code.toLowerCase().includes(posSearch.toLowerCase())
  );

  return (
    <div className="w-full space-y-6">
      <div className="border-b border-[#222222] pb-3 flex items-center justify-between">
        <h2 className="text-base font-extrabold text-white uppercase tracking-wide flex items-center gap-2">
          <ShoppingCart className="w-5 h-5 text-[#FF3B00]" /> Punto de Venta (POS Mostrador)
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Catalog search & add */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Buscar refacción, insumo o motocicleta..."
              value={posSearch}
              onChange={(e) => setPosSearch(e.target.value)}
              className="w-full bg-[#181818] border border-[#333333] focus:border-[#FF3B00] rounded-lg pl-9 pr-4 py-2 text-xs text-white outline-none"
            />
          </div>

          <div className="overflow-x-auto border border-[#222222] rounded-lg bg-[#111111]">
            <table className="w-full text-left text-xs text-gray-300">
              <thead className="bg-[#181818] text-gray-400 uppercase text-[10px] font-bold border-b border-[#222222]">
                <tr>
                  <th className="py-2.5 px-3">Código</th>
                  <th className="py-2.5 px-3">Producto / Refacción</th>
                  <th className="py-2.5 px-3 text-center">Stock</th>
                  <th className="py-2.5 px-3 text-right">Precio</th>
                  <th className="py-2.5 px-3 text-center">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1f1f1f]">
                {filteredInventory.map((item) => (
                  <tr key={item.id} className="hover:bg-[#161616]">
                    <td className="py-2 px-3 font-mono text-gray-400">{item.code}</td>
                    <td className="py-2 px-3 font-semibold text-white">{item.name}</td>
                    <td className="py-2 px-3 text-center">
                      <span className={`font-bold ${item.stock <= item.minStock ? 'text-amber-500' : 'text-gray-300'}`}>
                        {item.stock}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-right font-bold text-white">${item.price.toFixed(2)}</td>
                    <td className="py-2 px-3 text-center">
                      <button
                        onClick={() => addToCart(item)}
                        disabled={item.stock <= 0}
                        className="bg-[#2a2a2a] hover:bg-[#FF3B00] disabled:opacity-30 text-white px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer transition-colors"
                      >
                        + Agregar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 1 Col: Cart & Checkout */}
        <div className="bg-[#141414] border border-[#222222] p-4 rounded-lg flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase text-gray-300 border-b border-[#222222] pb-2 flex items-center justify-between">
              <span>Carrito de Compra</span>
              <span className="text-[#FF3B00] font-black">{cart.length} ítems</span>
            </h3>

            <div className="space-y-2 max-h-60 overflow-y-auto">
              {cart.length === 0 ? (
                <p className="text-xs text-gray-500 text-center py-8">Seleccione artículos del catálogo.</p>
              ) : (
                cart.map((c) => (
                  <div key={c.item.id} className="flex items-center justify-between text-xs py-1 border-b border-[#222222]">
                    <div>
                      <p className="font-semibold text-white">{c.item.name}</p>
                      <p className="text-[10px] text-gray-400">{c.qty}x ${c.item.price}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#FF3B00]">${(c.item.price * c.qty).toFixed(2)}</span>
                      <button onClick={() => removeFromCart(c.item.id)} className="text-gray-500 hover:text-rose-400">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="space-y-3 pt-3 border-t border-[#222222]">
            <div className="flex justify-between items-center text-sm font-black text-white">
              <span>TOTAL A COBRAR:</span>
              <span className="text-[#FF3B00] text-lg">${cartTotal.toFixed(2)} MXN</span>
            </div>

            <div>
              <label className="text-[11px] font-bold text-gray-400 uppercase block mb-1">Método de Pago</label>
              <div className="grid grid-cols-3 gap-1.5 text-xs">
                {(['Efectivo', 'Tarjeta', 'Transferencia'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setPaymentMethod(m)}
                    className={`py-1.5 rounded font-bold transition-all cursor-pointer ${
                      paymentMethod === m ? 'bg-[#FF3B00] text-white' : 'bg-[#222222] text-gray-400 hover:text-white'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleCompletePosSale}
              disabled={cart.length === 0}
              className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-extrabold py-2.5 rounded text-xs uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1.5"
            >
              <DollarSign className="w-4 h-4" /> Cobrar e Imprimir Ticket 80mm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
