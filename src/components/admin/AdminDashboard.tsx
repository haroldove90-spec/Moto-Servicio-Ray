import React from 'react';
import { Employee, ServiceOrder, InventoryItem, KardexEntry } from '../../types';
import { DollarSign, Wrench, Package, Bike, AlertTriangle, ArrowUpRight, Activity } from 'lucide-react';

interface AdminDashboardProps {
  employees: Employee[];
  orders: ServiceOrder[];
  inventory: InventoryItem[];
  kardex: KardexEntry[];
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  employees,
  orders,
  inventory,
  kardex,
}) => {
  // Calculations
  const totalLabor = orders.reduce((acc, o) => acc + o.laborCost, 0);
  const totalParts = orders.reduce((acc, o) => acc + o.partsCost, 0);
  const totalMotosStock = inventory.filter((i) => i.category === 'Motos Nuevas').reduce((acc, i) => acc + i.stock, 0);
  const lowStockItems = inventory.filter((i) => i.stock <= i.minStock);
  const grandTotalIngresos = totalLabor + totalParts + 28990; // Sample Moto sale included

  return (
    <div className="w-full space-y-6">
      {/* KPI Metric Strip - Bold Typography Divider Box */}
      <div className="w-full grid grid-cols-2 lg:grid-cols-4 border border-white/10 divide-x divide-y md:divide-y-0 divide-white/10 bg-black">
        <div className="p-5">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">
            <span>Ingresos Totales</span>
            <DollarSign className="w-4 h-4 text-[#FF4500]" />
          </div>
          <p className="text-2xl lg:text-3xl font-black italic text-white">${grandTotalIngresos.toLocaleString()} MXN</p>
          <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1 mt-1">
            <ArrowUpRight className="w-3 h-3" /> +18.4% vs mes anterior
          </span>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">
            <span>Mano de Obra</span>
            <Wrench className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl lg:text-3xl font-black italic text-white">${totalLabor.toLocaleString()} MXN</p>
          <span className="text-[10px] text-white/50 font-bold uppercase tracking-wider mt-1 block">Taller activo (7 mecánicos)</span>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">
            <span>Venta Refacciones</span>
            <Package className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-2xl lg:text-3xl font-black italic text-white">${totalParts.toLocaleString()} MXN</p>
          <span className="text-[10px] text-white/50 font-bold uppercase tracking-wider mt-1 block">Mostrador + Taller</span>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">
            <span>Motos Exhibición</span>
            <Bike className="w-4 h-4 text-[#FF4500]" />
          </div>
          <p className="text-2xl lg:text-3xl font-black italic text-white">{totalMotosStock} U.</p>
          <span className="text-[10px] text-[#FF4500] font-bold uppercase tracking-wider mt-1 block">Nuevas 2026</span>
        </div>
      </div>

      {/* Stock Warning Alert Banner (if any) */}
      {lowStockItems.length > 0 && (
        <div className="w-full bg-amber-950/40 border border-amber-500/30 p-3 flex items-center justify-between text-amber-200 text-xs">
          <div className="flex items-center gap-2 font-bold">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
            <span className="uppercase tracking-wider font-black">Alerta Stock Mínimo ({lowStockItems.length}):</span>
            <span className="font-normal text-amber-300">
              {lowStockItems.map((i) => `${i.name} (${i.stock})`).join(', ')}
            </span>
          </div>
        </div>
      )}

      {/* Employees Productivity Table */}
      <div className="w-full space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <h2 className="text-xs font-black uppercase tracking-[0.15em] text-white italic flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#FF4500]" /> Productividad y Comisiones (7 Empleados)
          </h2>
        </div>

        <div className="w-full overflow-x-auto border border-white/10 bg-black">
          <table className="w-full text-left text-xs text-white">
            <thead className="bg-white/5 text-white/50 uppercase text-[10px] font-bold tracking-widest border-b border-white/10">
              <tr>
                <th className="py-3 px-4">Empleado</th>
                <th className="py-3 px-4">Rol</th>
                <th className="py-3 px-4 text-center">Órdenes Mes</th>
                <th className="py-3 px-4 text-center">Horas Registradas</th>
                <th className="py-3 px-4 text-right">Comisión Generada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-white/5">
                  <td className="py-3 px-4 font-black uppercase text-white flex items-center gap-2.5">
                    <img src={emp.avatar} alt={emp.name} className="w-7 h-7 object-cover border border-white/20" />
                    <span>{emp.name}</span>
                  </td>
                  <td className="py-3 px-4 text-white/60 text-[11px] font-medium">{emp.role}</td>
                  <td className="py-3 px-4 text-center font-black italic text-white text-sm">{emp.completedOrdersMonth}</td>
                  <td className="py-3 px-4 text-center text-white/70 font-semibold">{emp.hoursWorkedMonth} hrs</td>
                  <td className="py-3 px-4 text-right font-black italic text-[#FF4500] text-sm">
                    ${emp.commissionEarnedMonth.toLocaleString()} MXN
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Kardex Movements */}
      <div className="w-full space-y-3 pt-2">
        <div className="border-b border-white/10 pb-2">
          <h2 className="text-xs font-black uppercase tracking-[0.15em] text-white italic">
            Kardex de Inventario (Últimos Movimientos)
          </h2>
        </div>
        <div className="w-full overflow-x-auto border border-white/10 bg-black">
          <table className="w-full text-left text-xs text-white">
            <thead className="bg-white/5 text-white/50 uppercase text-[10px] font-bold tracking-widest border-b border-white/10">
              <tr>
                <th className="py-2.5 px-4">Fecha/Hora</th>
                <th className="py-2.5 px-4">Código / Producto</th>
                <th className="py-2.5 px-4">Tipo</th>
                <th className="py-2.5 px-4 text-center">Cant</th>
                <th className="py-2.5 px-4">Motivo</th>
                <th className="py-2.5 px-4">Usuario</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {kardex.map((k) => (
                <tr key={k.id} className="hover:bg-white/5">
                  <td className="py-2.5 px-4 text-white/50 text-[11px]">{k.timestamp}</td>
                  <td className="py-2.5 px-4 font-bold text-white">{k.itemCode} - {k.itemName}</td>
                  <td className="py-2.5 px-4">
                    <span className={`px-2 py-0.5 text-[10px] font-black uppercase tracking-wider ${
                      k.type === 'Entrada' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                      k.type === 'Salida' ? 'bg-rose-950 text-rose-400 border border-rose-800' :
                      'bg-amber-950 text-amber-400 border border-amber-800'
                    }`}>
                      {k.type}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-center font-black italic text-white text-sm">{k.quantity}</td>
                  <td className="py-2.5 px-4 text-white/70">{k.reason}</td>
                  <td className="py-2.5 px-4 text-white/50 text-[11px]">{k.user}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
