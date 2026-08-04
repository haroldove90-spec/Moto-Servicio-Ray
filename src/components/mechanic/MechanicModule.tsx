import React, { useState } from 'react';
import { ServiceOrder, InventoryItem, OrderStatus } from '../../types';
import { Play, Pause, Square, Plus, Wrench, Clock, CheckCircle, PackageCheck, AlertCircle } from 'lucide-react';

interface MechanicModuleProps {
  orders: ServiceOrder[];
  inventory: InventoryItem[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onAddPartToOrder: (orderId: string, item: InventoryItem, qty: number) => void;
  onToggleTimer: (orderId: string) => void;
}

export const MechanicModule: React.FC<MechanicModuleProps> = ({
  orders,
  inventory,
  onUpdateOrderStatus,
  onAddPartToOrder,
  onToggleTimer,
}) => {
  const [selectedOrderId, setSelectedOrderId] = useState<string>(orders[0]?.id || '');
  const [selectedPartId, setSelectedPartId] = useState<string>('');
  const [partQty, setPartQty] = useState<number>(1);

  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || orders[0];

  const statusFlow: OrderStatus[] = [
    'Recibida',
    'En Diagnóstico',
    'Esperando Piezas',
    'En Reparación',
    'Lista para Entrega',
    'Entregada & Cobrada',
  ];

  const handleAddPart = () => {
    if (!selectedOrder || !selectedPartId) return;
    const item = inventory.find((i) => i.id === selectedPartId);
    if (!item) return;

    onAddPartToOrder(selectedOrder.id, item, partQty);
    setSelectedPartId('');
    setPartQty(1);
  };

  return (
    <div className="w-full space-y-6">
      <div className="border-b border-white/10 pb-3 flex items-center justify-between">
        <h2 className="text-sm font-black text-white uppercase italic tracking-wider flex items-center gap-2">
          <Wrench className="w-5 h-5 text-[#FF4500]" /> Módulo Técnico de Taller & Tiempos
        </h2>
      </div>

      {/* Orders Grid / Selector Strips */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 border-b border-white/10 pb-6">
        {orders.map((ord) => {
          const isSelected = ord.id === selectedOrder?.id;
          return (
            <button
              key={ord.id}
              onClick={() => setSelectedOrderId(ord.id)}
              className={`p-4 text-left transition-all border cursor-pointer ${
                isSelected
                  ? 'bg-[#FF4500]/10 border-[#FF4500] text-white'
                  : 'bg-black border-white/10 text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="font-black text-xs text-[#FF4500] italic">{ord.id}</span>
                <span className="text-[9px] bg-white/10 px-2 py-0.5 text-white font-bold uppercase tracking-wider">
                  {ord.status}
                </span>
              </div>
              <p className="font-black uppercase tracking-wider text-sm text-white italic">{ord.brand} {ord.model} ({ord.year})</p>
              <p className="text-[11px] text-white/60 mt-0.5">Cliente: {ord.clientName} | Placas: {ord.licensePlate}</p>
              <p className="text-[10px] text-amber-400 mt-1 flex items-center gap-1 font-bold uppercase tracking-wider">
                <Clock className="w-3 h-3" /> Tiempo: {ord.totalMinutesSpent} min registrados
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Selected Order Control Panel */}
      {selectedOrder && (
        <div className="w-full space-y-6">
          {/* Status Progression Workflow */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 block">
              Estatus del Trabajo (Avanzar Etapa)
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {statusFlow.map((st, idx) => {
                const isCurrent = selectedOrder.status === st;
                const isPassed = statusFlow.indexOf(selectedOrder.status) > idx;

                return (
                  <button
                    key={st}
                    onClick={() => onUpdateOrderStatus(selectedOrder.id, st)}
                    className={`py-2.5 px-2 text-[10px] font-black uppercase tracking-wider border cursor-pointer transition-all ${
                      isCurrent
                        ? 'bg-[#FF4500] text-black border-[#FF4500]'
                        : isPassed
                        ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-400'
                        : 'bg-black border-white/10 text-white/50 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {st}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Details & Timer & Parts Request */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Details & Part Add */}
            <div className="lg:col-span-2 space-y-4">
              <div className="p-5 bg-black border border-white/10 space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-[#FF4500] border-b border-white/10 pb-2 flex items-center justify-between">
                  <span>Detalle Técnico - {selectedOrder.brand} {selectedOrder.model} ({selectedOrder.licensePlate})</span>
                  <span className="text-white/40 font-bold">VIN: {selectedOrder.vin}</span>
                </h3>
                <div className="grid grid-cols-2 gap-4 text-xs text-white">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-white/40">Cliente:</p>
                    <p className="font-bold text-white">{selectedOrder.clientName} ({selectedOrder.clientPhone})</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-white/40">Kilometraje & Gasolina:</p>
                    <p className="font-bold text-white">{selectedOrder.mileage} KM | Gas: {selectedOrder.fuelLevel}%</p>
                  </div>
                  <div className="col-span-2 bg-white/5 p-3 border border-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-white/40 mb-1">Notas de Recepción:</p>
                    <p className="text-white italic">{selectedOrder.damageCheck.notes || 'Sin observaciones registradas.'}</p>
                  </div>
                </div>
              </div>

              {/* Solicitar Refacciones a la Orden */}
              <div className="p-5 bg-black border border-white/10 space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/10 pb-2 flex items-center gap-2">
                  <PackageCheck className="w-4 h-4 text-[#FF4500]" /> Solicitar Refacciones e Insumos a la Orden
                </h3>

                <div className="flex flex-col sm:flex-row gap-2">
                  <select
                    value={selectedPartId}
                    onChange={(e) => setSelectedPartId(e.target.value)}
                    className="flex-1 bg-black border border-white/10 focus:border-[#FF4500] px-3 py-2 text-xs text-white outline-none"
                  >
                    <option value="" className="bg-black text-white">-- Seleccionar Refacción del Almacén --</option>
                    {inventory.map((inv) => (
                      <option key={inv.id} value={inv.id} disabled={inv.stock <= 0} className="bg-black text-white">
                        {inv.code} - {inv.name} (${inv.price}) [Stock: {inv.stock}]
                      </option>
                    ))}
                  </select>

                  <input
                    type="number"
                    min="1"
                    value={partQty}
                    onChange={(e) => setPartQty(Number(e.target.value))}
                    className="w-20 bg-black border border-white/10 px-3 py-2 text-xs text-white text-center outline-none font-bold"
                  />

                  <button
                    onClick={handleAddPart}
                    disabled={!selectedPartId}
                    className="bg-[#FF4500] hover:bg-white hover:text-black disabled:opacity-40 text-black font-black px-4 py-2 text-xs uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1 transition-colors"
                  >
                    <Plus className="w-4 h-4" /> Cargar a Orden
                  </button>
                </div>

                {/* Items charged list */}
                <div className="mt-3">
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-wider mb-1">Piezas / Servicios en la Orden:</p>
                  <div className="space-y-1">
                    {selectedOrder.items.map((it) => (
                      <div key={it.id} className="flex justify-between items-center text-xs py-1.5 px-3 bg-white/5 border border-white/5">
                        <span className="text-white font-medium">{it.quantity}x {it.description}</span>
                        <span className="font-black italic text-[#FF4500]">${it.total}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right 1 Col: Timer Tracker */}
            <div className="bg-black border border-white/10 p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/10 pb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#FF4500]" /> Control de Tiempo por Trabajo
                </h3>

                <div className="text-center py-6 bg-white/5 border border-white/10">
                  <p className="text-4xl font-black italic text-white">{selectedOrder.totalMinutesSpent} min</p>
                  <span className={`text-[10px] font-black uppercase tracking-widest mt-2 inline-block px-3 py-1 ${
                    selectedOrder.isTimerRunning ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40 animate-pulse' : 'bg-white/10 text-white/50'
                  }`}>
                    {selectedOrder.isTimerRunning ? 'Cronómetro Activo' : 'Pausado'}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => onToggleTimer(selectedOrder.id)}
                  className={`w-full py-3.5 text-xs font-black uppercase tracking-widest cursor-pointer flex items-center justify-center gap-2 transition-colors ${
                    selectedOrder.isTimerRunning
                      ? 'bg-amber-500 hover:bg-amber-400 text-black'
                      : 'bg-[#FF4500] hover:bg-white hover:text-black text-black'
                  }`}
                >
                  {selectedOrder.isTimerRunning ? (
                    <>
                      <Pause className="w-4 h-4" /> Pausar Trabajo
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" /> Iniciar / Reanudar Trabajo
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
