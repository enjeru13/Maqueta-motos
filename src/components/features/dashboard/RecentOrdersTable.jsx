import React from "react";

const RecentOrdersTable = () => {
  return (
    <div className="rounded-xl bg-white dark:bg-[#1a120b] border border-border-light dark:border-border-dark shadow-sm overflow-hidden">
      <div className="p-6 border-b border-border-light dark:border-border-dark flex justify-between items-center">
        <h3 className="text-text-main dark:text-white text-lg font-bold">
          Órdenes Recientes
        </h3>
        <button className="text-sm font-medium text-primary hover:underline">
          Ver todas
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-text-muted dark:text-[#cc9c69] uppercase bg-[#fcfaf8] dark:bg-background-dark border-b border-border-light dark:border-border-dark">
            <tr>
              <th className="px-6 py-4 font-medium">Orden #</th>
              <th className="px-6 py-4 font-medium">Cliente</th>
              <th className="px-6 py-4 font-medium">Moto</th>
              <th className="px-6 py-4 font-medium">Estado</th>
              <th className="px-6 py-4 font-medium text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light dark:divide-border-dark">
            <tr className="hover:bg-[#fcfaf8] dark:hover:bg-background-dark transition-colors">
              <td className="px-6 py-4 font-medium text-text-main dark:text-white">
                #ORD-2023-001
              </td>
              <td className="px-6 py-4 text-[#5c4533] dark:text-[#a08b7a]">
                Juan Pérez
              </td>
              <td className="px-6 py-4 text-[#5c4533] dark:text-[#a08b7a]">
                Yamaha MT-07
              </td>
              <td className="px-6 py-4">
                <span className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 text-xs font-medium px-2.5 py-0.5 rounded border border-yellow-200 dark:border-yellow-900">
                  En Progreso
                </span>
              </td>
              <td className="px-6 py-4 text-right font-medium text-text-main dark:text-white">
                $320.00
              </td>
            </tr>
            {/* Puedes agregar más filas mockeadas o pasarlas por props */}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrdersTable;
