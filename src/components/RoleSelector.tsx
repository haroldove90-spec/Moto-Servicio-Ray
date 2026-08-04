import React from 'react';
import { UserRole } from '../types';
import { ShieldCheck, Receipt, Wrench, UserCheck } from 'lucide-react';

interface RoleSelectorProps {
  onSelectRole: (role: UserRole) => void;
}

export const RoleSelector: React.FC<RoleSelectorProps> = ({ onSelectRole }) => {
  const roles: { role: UserRole; title: string; icon: React.ReactNode }[] = [
    {
      role: 'admin',
      title: 'Administrador / Gerente',
      icon: <ShieldCheck className="w-12 h-12 md:w-16 md:h-16 text-[#FF4500] transition-transform group-hover:scale-110" />,
    },
    {
      role: 'pos',
      title: 'Recepcionista / Ventas POS',
      icon: <Receipt className="w-12 h-12 md:w-16 md:h-16 text-[#FF4500] transition-transform group-hover:scale-110" />,
    },
    {
      role: 'mechanic',
      title: 'Mecánico / Técnico',
      icon: <Wrench className="w-12 h-12 md:w-16 md:h-16 text-[#FF4500] transition-transform group-hover:scale-110" />,
    },
    {
      role: 'client',
      title: 'Cliente (Consulta)',
      icon: <UserCheck className="w-12 h-12 md:w-16 md:h-16 text-[#FF4500] transition-transform group-hover:scale-110" />,
    },
  ];

  return (
    <div className="w-full min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 py-12 select-none">
      {/* Logo & System Name - Bold Typography style */}
      <div className="flex flex-col items-center text-center space-y-4 mb-16">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 bg-[#FF4500] flex items-center justify-center font-black text-black text-2xl italic tracking-tighter shrink-0">
            R27
          </div>
          <span className="text-3xl md:text-5xl font-black tracking-tighter text-white uppercase italic">
            Moto Servicio <span className="text-[#FF4500]">Ray 27</span>
          </span>
        </div>
      </div>

      {/* Role Selector Grid */}
      <div className="w-full max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 px-4">
        {roles.map((r) => (
          <button
            key={r.role}
            onClick={() => onSelectRole(r.role)}
            className="group flex flex-col items-center justify-center p-8 border border-white/10 bg-white/5 hover:border-[#FF4500] hover:bg-[#FF4500]/10 transition-all duration-200 cursor-pointer focus:outline-none"
          >
            <div className="mb-4">
              {r.icon}
            </div>
            <span className="text-sm md:text-base font-black uppercase tracking-wider text-center text-white/90 group-hover:text-[#FF4500]">
              {r.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
