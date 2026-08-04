import React, { useState } from 'react';
import { ServiceOrder } from '../../types';
import { Search, CheckCircle2, MessageSquare, ShieldAlert, Bike, Clock, FileCheck } from 'lucide-react';

interface ClientModuleProps {
  orders: ServiceOrder[];
  onApproveQuote?: (orderId: string) => void;
}

export const ClientModule: React.FC<ClientModuleProps> = ({ orders, onApproveQuote }) => {
  const [searchTerm, setSearchTerm] = useState('7B9XY');
  const [searchedOrder, setSearchedOrder] = useState<ServiceOrder | null>(
    orders.find((o) => o.licensePlate === '7B9XY') || orders[0] || null
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = orders.find(
      (o) =>
        o.id.toLowerCase() === searchTerm.toLowerCase() ||
        o.licensePlate.toLowerCase() === searchTerm.toLowerCase() ||
        o.clientPhone.includes(searchTerm)
    );
    setSearchedOrder(found || null);
  };

  const statusSteps = [
    'Recibida',
    'En Diagnóstico',
    'Esperando Piezas',
    'En Reparación',
    'Lista para Entrega',
    'Entregada & Cobrada',
  ];

  const getWhatsAppLink = (order: ServiceOrder) => {
    const text = encodeURIComponent(
      `Hola Raymundo Gómez, consulto sobre la orden #${order.id} de mi motocicleta ${order.brand} ${order.model} (${order.licensePlate}).`
    );
    return `https://wa.me/525512345678?text=${text}`;
  };

  return (
    <div className="w-full space-y-6">
      <div className="border-b border-white/10 pb-3 flex items-center justify-between">
        <h2 className="text-sm font-black text-white uppercase italic tracking-wider flex items-center gap-2">
          <Bike className="w-5 h-5 text-[#FF4500]" /> Seguimiento de Motocicleta (Consulta Cliente)
        </h2>
      </div>

      {/* Search Input Bar */}
      <form onSubmit={handleSearch} className="flex gap-2 max-w-xl">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-white/40 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Ingrese Placa (ej. 7B9XY) o Folio (ej. ORD-2701)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-black border border-white/10 focus:border-[#FF4500] pl-9 pr-4 py-2.5 text-xs text-white outline-none"
          />
        </div>
        <button
          type="submit"
          className="bg-[#FF4500] hover:bg-white hover:text-black text-black font-black px-5 py-2.5 text-xs uppercase tracking-wider cursor-pointer transition-colors"
        >
          Consultar
        </button>
      </form>

      {searchedOrder ? (
        <div className="w-full space-y-6">
          {/* Main Info Strip */}
          <div className="p-5 bg-black border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-xs font-black text-[#FF4500] italic">FOLIO: #{searchedOrder.id}</span>
              <h3 className="text-xl font-black italic uppercase text-white">{searchedOrder.brand} {searchedOrder.model} ({searchedOrder.year})</h3>
              <p className="text-xs text-white/60 mt-0.5">
                Placas: {searchedOrder.licensePlate} | Cliente: {searchedOrder.clientName}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={getWhatsAppLink(searchedOrder)}
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 text-xs font-black uppercase tracking-wider flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" /> Contactar a Raymundo Gómez
              </a>
            </div>
          </div>

          {/* Status Tracker Bar */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
              Estado de Trabajo en Tiempo Real
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {statusSteps.map((step, idx) => {
                const currentIdx = statusSteps.indexOf(searchedOrder.status);
                const isPassed = currentIdx >= idx;
                const isCurrent = searchedOrder.status === step;

                return (
                  <div
                    key={step}
                    className={`p-3 border text-center text-xs transition-all ${
                      isCurrent
                        ? 'bg-[#FF4500] border-[#FF4500] text-black font-black'
                        : isPassed
                        ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-400 font-bold'
                        : 'bg-black border-white/10 text-white/40'
                    }`}
                  >
                    <p className="text-[9px] font-bold uppercase tracking-wider opacity-70 mb-0.5">Paso {idx + 1}</p>
                    <p className="uppercase text-[10px] font-black">{step}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Budget Approval & Items */}
          <div className="p-5 bg-black border border-white/10 space-y-3">
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <h3 className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#FF4500]" /> Presupuesto Desglosado
              </h3>
              <span className="text-lg font-black italic text-[#FF4500]">${searchedOrder.totalCost.toFixed(2)} MXN</span>
            </div>

            <div className="space-y-1 divide-y divide-white/5">
              {searchedOrder.items.map((it) => (
                <div key={it.id} className="flex justify-between py-2 text-xs">
                  <span className="text-white/80">{it.quantity}x {it.description}</span>
                  <span className="font-bold text-white">${it.total.toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 flex justify-end">
              <button
                onClick={() => onApproveQuote && onApproveQuote(searchedOrder.id)}
                className="bg-emerald-500 hover:bg-emerald-400 text-black font-black px-5 py-2.5 text-xs uppercase tracking-wider cursor-pointer flex items-center gap-2 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" /> Aprobar Presupuesto
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-8 text-center text-white/50 bg-black border border-white/10">
          <ShieldAlert className="w-8 h-8 text-amber-500 mx-auto mb-2" />
          <p className="text-sm font-black uppercase text-white">No se encontró ninguna orden con ese criterio.</p>
          <p className="text-xs text-white/50 mt-1">Verifique la placa o el folio e intente de nuevo.</p>
        </div>
      )}
    </div>
  );
};
