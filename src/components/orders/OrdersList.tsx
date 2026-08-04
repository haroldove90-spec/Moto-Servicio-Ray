import React, { useState } from 'react';
import { ServiceOrder, OrderStatus, Employee } from '../../types';
import { ClipboardList, Printer, Send, Clock, Filter, ChevronRight } from 'lucide-react';

interface OrdersListProps {
  orders: ServiceOrder[];
  employees: Employee[];
  onUpdateStatus: (orderId: string, status: OrderStatus) => void;
  onPrintTicket: (order: ServiceOrder) => void;
}

export const OrdersList: React.FC<OrdersListProps> = ({
  orders,
  employees,
  onUpdateStatus,
  onPrintTicket,
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('Todos');

  const statusOptions: (OrderStatus | 'Todos')[] = [
    'Todos',
    'Recibida',
    'En Diagnóstico',
    'Esperando Piezas',
    'En Reparación',
    'Lista para Entrega',
    'Entregada & Cobrada',
  ];

  const filteredOrders = orders.filter((o) => filterStatus === 'Todos' || o.status === filterStatus);

  const getWhatsAppLink = (order: ServiceOrder) => {
    const text = encodeURIComponent(
      `Hola ${order.clientName}, le saludamos de Moto Servicio Ray 27. Le informamos que su motocicleta ${order.brand} ${order.model} está en estado: ${order.status.toUpperCase()}.`
    );
    return `https://wa.me/52${order.clientPhone.replace(/\D/g, '')}?text=${text}`;
  };

  return (
    <div className="w-full space-y-6">
      <div className="border-b border-white/10 pb-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-sm font-black text-white uppercase italic tracking-wider flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-[#FF4500]" /> Gestión de Órdenes de Servicio
        </h2>
      </div>

      {/* Filter bar */}
      <div className="flex bg-black border border-white/10 p-1 text-xs font-bold overflow-x-auto">
        {statusOptions.map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
              filterStatus === st ? 'bg-[#FF4500] text-black' : 'text-white/50 hover:text-white'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="w-full overflow-x-auto border border-white/10 bg-black">
        <table className="w-full text-left text-xs text-white">
          <thead className="bg-white/5 text-white/50 uppercase text-[10px] font-bold tracking-widest border-b border-white/10">
            <tr>
              <th className="py-2.5 px-3">Folio</th>
              <th className="py-2.5 px-3">Cliente / Teléfono</th>
              <th className="py-2.5 px-3">Motocicleta / Placas</th>
              <th className="py-2.5 px-3">Mecánico</th>
              <th className="py-2.5 px-3">Estatus</th>
              <th className="py-2.5 px-3 text-right">Total ($)</th>
              <th className="py-2.5 px-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredOrders.map((ord) => (
              <tr key={ord.id} className="hover:bg-white/5">
                <td className="py-2.5 px-3 font-black text-[#FF4500] italic">{ord.id}</td>
                <td className="py-2.5 px-3">
                  <p className="font-bold text-white">{ord.clientName}</p>
                  <p className="text-[10px] text-white/50">{ord.clientPhone}</p>
                </td>
                <td className="py-2.5 px-3">
                  <p className="font-semibold text-white">{ord.brand} {ord.model} ({ord.year})</p>
                  <p className="text-[10px] text-white/50">Placas: {ord.licensePlate} | Gas: {ord.fuelLevel}%</p>
                </td>
                <td className="py-2.5 px-3 text-white/70 font-medium">{ord.assignedMechanicName}</td>
                <td className="py-2.5 px-3">
                  <select
                    value={ord.status}
                    onChange={(e) => onUpdateStatus(ord.id, e.target.value as OrderStatus)}
                    className="bg-black border border-white/10 text-white text-[10px] font-bold py-1 px-2 uppercase outline-none cursor-pointer"
                  >
                    {statusOptions.filter((s) => s !== 'Todos').map((st) => (
                      <option key={st} value={st} className="bg-black text-white">
                        {st}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-2.5 px-3 text-right font-black italic text-white text-sm">${ord.totalCost.toFixed(2)}</td>
                <td className="py-2.5 px-3 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => onPrintTicket(ord)}
                      title="Imprimir ticket 80mm"
                      className="bg-white/10 hover:bg-[#FF4500] hover:text-black text-white p-1.5 transition-colors cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                    </button>
                    <a
                      href={getWhatsAppLink(ord)}
                      target="_blank"
                      rel="noreferrer"
                      title="Avisar por WhatsApp"
                      className="bg-emerald-950/80 hover:bg-emerald-500 hover:text-black text-emerald-400 p-1.5 transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
