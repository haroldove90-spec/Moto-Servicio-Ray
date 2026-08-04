import React from 'react';
import { ServiceOrder, SalesTransaction } from '../../types';
import { Printer, X, CheckCircle } from 'lucide-react';

interface TicketModalProps {
  order?: ServiceOrder | null;
  sale?: SalesTransaction | null;
  onClose: () => void;
}

export const TicketModal: React.FC<TicketModalProps> = ({ order, sale, onClose }) => {
  if (!order && !sale) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-black border border-white/10 text-white w-full max-w-sm overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
          <span className="text-xs font-black uppercase tracking-wider text-[#FF4500] flex items-center gap-1.5">
            <Printer className="w-4 h-4" /> Ticket Térmico 80mm
          </span>
          <button onClick={onClose} className="text-white/60 hover:text-white p-1 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 80mm Ticket Visual Preview Area */}
        <div className="p-6 overflow-y-auto bg-white text-black font-mono text-xs flex-1 select-text" id="ticket-print-area">
          <div className="text-center space-y-1 mb-4 border-b border-dashed border-gray-400 pb-3">
            <p className="text-base font-black uppercase">MOTO SERVICIO RAY 27</p>
            <p className="text-[10px]">Taller Especializado, Refacciones y Motos</p>
            <p className="text-[10px]">Gerente: Raymundo Gómez</p>
            <p className="text-[10px]">Tel: 55-RAY27-MOTO</p>
            <p className="text-[10px]">--------------------------------</p>
            <p className="text-[10px] font-bold">
              {order ? `ORDEN DE SERVICIO #${order.id}` : `TICKET DE VENTA #${sale?.id}`}
            </p>
            <p className="text-[10px] text-gray-600">{order?.receptionDate || sale?.date}</p>
          </div>

          {order && (
            <div className="space-y-1.5 mb-4 border-b border-dashed border-gray-400 pb-3">
              <p><strong>CLIENTE:</strong> {order.clientName}</p>
              <p><strong>TEL:</strong> {order.clientPhone}</p>
              <p><strong>MOTO:</strong> {order.brand} {order.model} ({order.year})</p>
              <p><strong>PLACAS:</strong> {order.licensePlate} | <strong>KM:</strong> {order.mileage}</p>
              <p><strong>MECÁNICO:</strong> {order.assignedMechanicName}</p>
            </div>
          )}

          {/* Line items */}
          <div className="space-y-1 border-b border-dashed border-gray-400 pb-3 mb-3">
            <div className="flex justify-between font-bold border-b border-gray-300 pb-1 mb-1">
              <span>CANT / CONCEPT</span>
              <span>TOTAL</span>
            </div>
            {order?.items.map((item) => (
              <div key={item.id} className="flex justify-between py-0.5">
                <span className="truncate pr-2">{item.quantity}x {item.description}</span>
                <span className="font-bold">${item.total.toFixed(2)}</span>
              </div>
            ))}
            {sale?.items.map((item, idx) => (
              <div key={idx} className="flex justify-between py-0.5">
                <span className="truncate pr-2">{item.qty}x {item.name}</span>
                <span className="font-bold">${item.total.toFixed(2)}</span>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="space-y-1 text-right mb-4 border-b border-dashed border-gray-400 pb-3">
            {order && <p>Mano de obra: ${order.laborCost.toFixed(2)}</p>}
            {order && <p>Refacciones: ${order.partsCost.toFixed(2)}</p>}
            <p className="text-sm font-black">TOTAL: ${(order?.totalCost || sale?.total || 0).toFixed(2)} MXN</p>
            <p className="text-[10px]">Pago: {order?.paymentMethod || sale?.paymentMethod || 'Pendiente'}</p>
          </div>

          <div className="text-center text-[10px] space-y-1">
            <p className="font-bold">¡GRACIAS POR SU PREFERENCIA!</p>
            <p>Garantía de servicio: 30 días</p>
            <p>Raymundo Gómez - Moto Servicio Ray 27</p>
          </div>
        </div>

        {/* Actions */}
        <div className="p-3 bg-white/5 border-t border-white/10 flex gap-2">
          <button
            onClick={handlePrint}
            className="flex-1 bg-[#FF4500] hover:bg-white hover:text-black text-black py-2 px-3 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <Printer className="w-4 h-4" /> Imprimir (80mm)
          </button>
          <button
            onClick={onClose}
            className="bg-white/10 hover:bg-white/20 text-white py-2 px-3 text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
