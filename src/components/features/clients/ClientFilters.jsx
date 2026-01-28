import React from "react";
import { Search, Filter } from "lucide-react";

const ClientFilters = () => {
  return (
    <div className="bg-white dark:bg-[#1a120b] p-2 rounded-xl shadow-sm border border-border-light dark:border-border-dark flex flex-col md:flex-row gap-4 items-center">
      {/* Search */}
      <div className="flex-1 w-full">
        <label className="flex items-center w-full h-11 bg-background-light dark:bg-[#2d241b] rounded-lg px-3 focus-within:ring-2 focus-within:ring-primary/20 transition-all border border-transparent focus-within:border-primary/50">
          <Search className="text-text-muted dark:text-gray-500" size={20} />
          <input
            className="w-full bg-transparent border-none focus:ring-0 text-text-main dark:text-white placeholder:text-text-muted text-sm ml-2 focus:outline-none"
            placeholder="Buscar por nombre, teléfono o placa (ej. XKJ-90)..."
            type="text"
          />
        </label>
      </div>

      {/* Chips / Filters */}
      <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 px-1 no-scrollbar">
        <button className="whitespace-nowrap px-4 py-2 rounded-lg bg-text-main dark:bg-white text-white dark:text-text-main text-sm font-medium shadow-sm transition-colors">
          Todos
        </button>
        <button className="whitespace-nowrap px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 text-text-muted dark:text-gray-300 text-sm font-medium transition-colors">
          Recientes
        </button>
        <button className="whitespace-nowrap px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 text-text-muted dark:text-gray-300 text-sm font-medium transition-colors">
          Con Deuda
        </button>
        <button className="whitespace-nowrap px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 text-text-muted dark:text-gray-300 text-sm font-medium transition-colors">
          Inactivos
        </button>

        <div className="w-px h-6 bg-border-light dark:bg-border-dark mx-2"></div>

        <button className="flex items-center gap-2 whitespace-nowrap px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 text-text-muted dark:text-gray-300 text-sm font-medium transition-colors">
          <Filter size={18} />
          <span>Filtrar</span>
        </button>
      </div>
    </div>
  );
};

export default ClientFilters;
