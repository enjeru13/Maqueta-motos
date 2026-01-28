import React from "react";
import { Search, Bell, Menu } from "lucide-react"; // Importamos Menu

const Header = ({ toggleSidebar }) => { // Recibimos la función toggle
  const today = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const dateStr = today.toLocaleDateString('es-ES', options).charAt(0).toUpperCase() + today.toLocaleDateString('es-ES', options).slice(1);

  return (
    <header className="shrink-0 px-4 md:px-8 py-5 flex justify-between items-center bg-[#fcfaf8]/80 dark:bg-[#1a120b]/80 backdrop-blur-sm sticky top-0 z-10">
      
      {/* Izquierda: Botón Menú (Móvil) + Fecha */}
      <div className="flex items-center gap-3">
        <button 
          onClick={toggleSidebar} 
          className="p-2 -ml-2 rounded-lg text-text-main dark:text-white hover:bg-gray-100 dark:hover:bg-white/10 lg:hidden"
        >
          <Menu size={24} />
        </button>
        <p className="hidden md:block text-sm text-text-muted dark:text-[#cc9c69] font-medium">
            {dateStr}
        </p>
      </div>

      {/* Derecha: Buscador + Notificaciones */}
      <div className="flex items-center gap-2 md:gap-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            className="pl-10 pr-4 py-2 rounded-full bg-white dark:bg-[#2d2218] border border-border-light dark:border-border-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-64 transition-shadow text-text-main dark:text-white"
            placeholder="Buscar..."
            type="text"
          />
        </div>
        {/* Buscador Icono solo en móvil */}
        <button className="md:hidden p-2 text-text-muted">
            <Search size={20} />
        </button>

        <button className="relative p-2 rounded-full hover:bg-[#f4ede7] dark:hover:bg-[#2d2218] transition-colors text-[#5c4533] dark:text-[#d0bba6]">
          <Bell size={20} />
          <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-[#fcfaf8] dark:border-[#1a120b]"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;