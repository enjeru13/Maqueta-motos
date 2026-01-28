import React from "react";
import { Search } from "lucide-react";

const InventoryFilters = () => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 bg-white dark:bg-[#1a120b] p-4 rounded-xl border border-border-light dark:border-border-dark shadow-sm items-end">
      {/* Búsqueda */}
      <label className="flex flex-col w-full sm:flex-[2]">
        <span className="text-xs font-bold text-text-muted dark:text-gray-400 mb-1.5 ml-1">
          Búsqueda
        </span>
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted dark:text-gray-500"
            size={18}
          />
          <input
            className="flex w-full rounded-lg text-text-main dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-[#fcfaf8] dark:bg-[#1e1611] h-11 pl-10 pr-4 text-sm font-normal placeholder:text-text-muted dark:placeholder:text-gray-600 transition-shadow"
            placeholder="Buscar por código, nombre o descripción..."
          />
        </div>
      </label>

      {/* Categoría */}
      <label className="flex flex-col w-full sm:flex-1">
        <span className="text-xs font-bold text-text-muted dark:text-gray-400 mb-1.5 ml-1">
          Categoría
        </span>
        <select className="flex w-full rounded-lg text-text-main dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-[#fcfaf8] dark:bg-[#1e1611] h-11 px-4 text-sm font-normal cursor-pointer">
          <option value="">Todas las categorías</option>
          <option value="aceites">Aceites y Fluidos</option>
          <option value="frenos">Sistema de Frenos</option>
          <option value="neumaticos">Cauchos / Neumáticos</option>
          <option value="transmision">Transmisión</option>
          <option value="motor">Motor</option>
        </select>
      </label>

      {/* Estado */}
      <label className="flex flex-col w-full sm:flex-1">
        <span className="text-xs font-bold text-text-muted dark:text-gray-400 mb-1.5 ml-1">
          Estado de Stock
        </span>
        <select className="flex w-full rounded-lg text-text-main dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-[#fcfaf8] dark:bg-[#1e1611] h-11 px-4 text-sm font-normal cursor-pointer">
          <option value="">Todos</option>
          <option value="bajo">Stock Bajo</option>
          <option value="disponible">Disponible</option>
          <option value="agotado">Agotado</option>
        </select>
      </label>
    </div>
  );
};

export default InventoryFilters;
