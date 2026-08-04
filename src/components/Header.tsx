import React from 'react';
import { UserRole } from '../types';
import { LogOut, ShieldCheck, Receipt, Wrench, UserCheck } from 'lucide-react';

interface HeaderProps {
  currentRole: UserRole;
  onLogout: () => void;
  staffName?: string;
}

export const Header: React.FC<HeaderProps> = ({ currentRole, onLogout, staffName }) => {
  const getRoleInfo = (role: UserRole) => {
    switch (role) {
      case 'admin':
        return { label: 'Administrador / Gerente', icon: <ShieldCheck className="w-4 h-4 text-[#FF4500]" /> };
      case 'pos':
        return { label: 'Recepcionista / Ventas POS', icon: <Receipt className="w-4 h-4 text-[#FF4500]" /> };
      case 'mechanic':
        return { label: 'Mecánico / Técnico', icon: <Wrench className="w-4 h-4 text-[#FF4500]" /> };
      case 'client':
        return { label: 'Cliente (Consulta)', icon: <UserCheck className="w-4 h-4 text-[#FF4500]" /> };
    }
  };

  const roleInfo = getRoleInfo(currentRole);

  return (
    <header className="w-full bg-black border-b border-white/10 px-4 md:px-8 py-3 flex items-center justify-between sticky top-0 z-40">
      {/* Brand & Logo */}
      <div className="flex items-center space-x-3">
        <div className="w-9 h-9 bg-[#FF4500] flex items-center justify-center font-black text-black text-lg italic tracking-tighter shrink-0">
          R27
        </div>
        <span className="text-lg md:text-xl font-black tracking-tighter uppercase italic text-white">
          Moto Servicio <span className="text-[#FF4500]">Ray 27</span>
        </span>
      </div>

      {/* Role Badge & User Info + Logout */}
      <div className="flex items-center space-x-4">
        <div className="hidden sm:flex items-center space-x-2 bg-white/5 px-3 py-1.5 border border-white/10 text-[10px] font-bold uppercase tracking-widest text-white/70">
          {roleInfo.icon}
          <span>{roleInfo.label}</span>
          {staffName && (
            <>
              <span className="text-white/20">|</span>
              <span className="text-white font-extrabold">{staffName}</span>
            </>
          )}
        </div>

        {/* Logout / Switch Role Button */}
        <button
          onClick={onLogout}
          title="Cerrar sesión / Cambiar de rol"
          className="flex items-center space-x-2 bg-white/5 hover:bg-[#FF4500] text-white hover:text-black px-3.5 py-1.5 border border-white/10 text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden md:inline">Cerrar Sesión</span>
        </button>
      </div>
    </header>
  );
};
