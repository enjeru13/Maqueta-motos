import React from "react";
import { DollarSign, Percent, Globe } from "lucide-react";

const ConfigFinance = () => {
  return (
    <section
      id="finanzas"
      className="scroll-mt-28 pt-8 border-t border-gray-200 dark:border-gray-800"
    >
      <div className="mb-6">
        <h3 className="text-xl font-bold text-text-main dark:text-white">
          Impuestos y Moneda
        </h3>
        <p className="text-text-muted dark:text-gray-400 text-sm mt-1">
          Configuración regional para cobros y facturación.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Moneda */}
        <div className="bg-white dark:bg-[#1a120b] rounded-xl shadow-sm border border-border-light dark:border-border-dark p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-lg">
              <Globe size={24} />
            </div>
            <h4 className="font-bold text-base text-text-main dark:text-white">
              Divisa Regional
            </h4>
          </div>
          <div>
            <label className="block text-sm font-semibold text-text-main dark:text-gray-300 mb-2">
              Moneda del Sistema
            </label>
            <div className="relative">
              <select className="w-full h-11 pl-4 pr-10 rounded-lg border-gray-300 dark:border-gray-600 bg-transparent text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary text-text-main dark:text-white appearance-none cursor-pointer">
                <option value="USD">Dólar Estadounidense (USD)</option>
                <option value="EUR">Euro (EUR)</option>
                <option value="MXN">Peso Mexicano (MXN)</option>
                <option value="COP">Peso Colombiano (COP)</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                <DollarSign size={16} />
              </div>
            </div>
          </div>
        </div>

        {/* Impuestos */}
        <div className="bg-white dark:bg-[#1a120b] rounded-xl shadow-sm border border-border-light dark:border-border-dark p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg">
              <Percent size={24} />
            </div>
            <h4 className="font-bold text-base text-text-main dark:text-white">
              Configuración Fiscal
            </h4>
          </div>
          <div>
            <label className="block text-sm font-semibold text-text-main dark:text-gray-300 mb-2">
              IVA / Impuesto (%)
            </label>
            <div className="relative group">
              <input
                className="w-full h-11 pl-4 pr-10 rounded-lg border-gray-300 dark:border-gray-600 bg-transparent text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary text-text-main dark:text-white font-mono"
                type="number"
                defaultValue="21"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold">
                %
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConfigFinance;
