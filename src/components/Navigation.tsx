import React from 'react';
import { UserRole } from '../types';
import {
  LayoutDashboard,
  ClipboardList,
  Package,
  ShoppingCart,
  Users,
  Wrench,
  Timer,
  PlusCircle,
  Search,
  FileCheck,
  MessageSquare,
  Boxes,
} from 'lucide-react';

export interface NavTab {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface NavigationProps {
  currentRole: UserRole;
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentRole, activeTab, onTabChange }) => {
  const getTabsForRole = (role: UserRole): NavTab[] => {
    switch (role) {
      case 'admin':
        return [
          { id: 'admin-dashboard', label: 'Dashboard & KPIs', icon: <LayoutDashboard className="w-5 h-5" /> },
          { id: 'orders', label: 'Órdenes de Servicio', icon: <ClipboardList className="w-5 h-5" /> },
          { id: 'inventory', label: 'Inventario & Motos', icon: <Package className="w-5 h-5" /> },
          { id: 'productivity', label: 'Equipo & Desempeño', icon: <Users className="w-5 h-5" /> },
          { id: 'pos-sales', label: 'Caja & Ventas POS', icon: <ShoppingCart className="w-5 h-5" /> },
        ];
      case 'pos':
        return [
          { id: 'pos-reception', label: 'Recepción Digital', icon: <PlusCircle className="w-5 h-5" /> },
          { id: 'orders', label: 'Órdenes de Taller', icon: <ClipboardList className="w-5 h-5" /> },
          { id: 'pos-counter', label: 'Venta Mostrador', icon: <ShoppingCart className="w-5 h-5" /> },
          { id: 'inventory', label: 'Consulta Stock', icon: <Boxes className="w-5 h-5" /> },
        ];
      case 'mechanic':
        return [
          { id: 'mechanic-orders', label: 'Mis Órdenes', icon: <Wrench className="w-5 h-5" /> },
          { id: 'mechanic-timer', label: 'Tiempos & Avances', icon: <Timer className="w-5 h-5" /> },
          { id: 'inventory', label: 'Catalogo Refacciones', icon: <Package className="w-5 h-5" /> },
        ];
      case 'client':
        return [
          { id: 'client-status', label: 'Estado de Moto', icon: <Search className="w-5 h-5" /> },
          { id: 'client-quote', label: 'Aprobar Presupuesto', icon: <FileCheck className="w-5 h-5" /> },
          { id: 'client-whatsapp', label: 'WhatsApp Taller', icon: <MessageSquare className="w-5 h-5" /> },
        ];
    }
  };

  const tabs = getTabsForRole(currentRole);

  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-black border-r border-white/10 min-h-[calc(100vh-57px)] p-4 space-y-1.5 shrink-0">
        <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
          Módulos
        </div>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center space-x-3 px-3.5 py-3 text-xs font-black uppercase tracking-wider transition-colors cursor-pointer text-left ${
                isActive
                  ? 'bg-[#FF4500] text-black'
                  : 'text-white/70 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10'
              }`}
            >
              <span className={isActive ? 'text-black' : 'text-white/50'}>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </aside>

      {/* Mobile & Tablet Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-black border-t border-white/10 z-50 flex justify-around items-center h-16 px-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center flex-1 h-full text-[9px] font-black uppercase tracking-wider transition-colors ${
                isActive ? 'text-[#FF4500] bg-white/5' : 'text-white/50 hover:text-white'
              }`}
            >
              <div className="mb-0.5">
                {tab.icon}
              </div>
              <span className="truncate max-w-[75px]">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
