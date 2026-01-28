import React from "react";
import { AlertTriangle, Wrench } from "lucide-react";

const ConfigOperations = () => {
  return (
    <section
      id="stock"
      className="scroll-mt-28 pt-8 border-t border-gray-200 dark:border-gray-800"
    >
      <div className="mb-6">
        <h3 className="text-xl font-bold text-text-main dark:text-white">
          Stock y Servicios
        </h3>
        <p className="text-text-muted dark:text-gray-400 text-sm mt-1">
          Parámetros operativos para inventario y mano de obra.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Alerta Stock */}
        <div className="bg-white dark:bg-[#1a120b] rounded-xl shadow-sm border border-border-light dark:border-border-dark p-6 relative overflow-hidden group">
          {/* Decoración Fondo */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8 transition-transform duration-500 group-hover:scale-110 pointer-events-none"></div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-orange-100 dark:bg-orange-900/30 text-primary rounded-lg">
                <AlertTriangle size={20} />
              </div>
              <h4 className="font-bold text-base text-text-main dark:text-white">
                Alerta Stock Crítico
              </h4>
            </div>

            <p className="text-sm text-text-muted mb-6 h-10">
              Notificar cuando un producto baje de esta cantidad.
            </p>

            <div className="flex items-center gap-4">
              <input
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-primary"
                type="range"
                min="1"
                max="20"
                defaultValue="5"
              />
              <div className="w-12 h-10 flex items-center justify-center rounded-lg border-2 border-primary/20 bg-primary/5 font-bold text-primary">
                5
              </div>
            </div>
          </div>
        </div>

        {/* Precio Mano Obra */}
        <div className="bg-white dark:bg-[#1a120b] rounded-xl shadow-sm border border-border-light dark:border-border-dark p-6 relative overflow-hidden group">
          {/* Decoración Fondo */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-bl-full -mr-8 -mt-8 transition-transform duration-500 group-hover:scale-110 pointer-events-none"></div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg">
                <Wrench size={20} />
              </div>
              <h4 className="font-bold text-base text-text-main dark:text-white">
                Precio Mano de Obra
              </h4>
            </div>

            <p className="text-sm text-text-muted mb-6 h-10">
              Costo estándar por hora de servicio mecánico.
            </p>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted font-semibold">
                $
              </span>
              <input
                className="w-full pl-9 pr-16 h-11 rounded-lg border-gray-300 dark:border-gray-600 bg-transparent text-lg font-bold text-text-main dark:text-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                type="number"
                defaultValue="45.00"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-text-muted uppercase tracking-wider">
                / Hora
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConfigOperations;
