import React from "react";
import { Plus, Edit, MoreVertical } from "lucide-react";

const ConfigUsers = () => {
  return (
    <section
      id="usuarios"
      className="scroll-mt-28 pt-8 border-t border-gray-200 dark:border-gray-800"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 gap-4">
        <div>
          <h3 className="text-xl font-bold text-text-main dark:text-white">
            Gestión de Usuarios
          </h3>
          <p className="text-text-muted dark:text-gray-400 text-sm mt-1">
            Control de acceso y roles del personal.
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 dark:bg-[#2c2016] hover:bg-gray-200 dark:hover:bg-[#3a2e25] text-sm font-bold rounded-lg transition-colors text-text-main dark:text-white">
          <Plus size={18} />
          Nuevo Usuario
        </button>
      </div>

      <div className="bg-white dark:bg-[#1a120b] rounded-xl shadow-sm border border-border-light dark:border-border-dark overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 dark:bg-[#251a12] text-xs uppercase text-text-muted font-bold tracking-wider border-b border-border-light dark:border-border-dark">
              <tr>
                <th className="px-6 py-4">Usuario</th>
                <th className="px-6 py-4">Rol</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-border-dark">
              {/* Row 1 */}
              <tr className="hover:bg-gray-50 dark:hover:bg-[#251a12]/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="size-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                      CR
                    </div>
                    <div>
                      <div className="font-bold text-text-main dark:text-white">
                        Carlos Ruiz
                      </div>
                      <div className="text-text-muted text-xs">
                        carlos@mototallerx.com
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                    Administrador
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-text-main dark:text-gray-300 font-medium">
                      Activo
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-gray-400 hover:text-primary transition-colors p-2 hover:bg-gray-100 dark:hover:bg-white/5 rounded-full">
                    <Edit size={18} />
                  </button>
                </td>
              </tr>
              {/* Row 2 */}
              <tr className="hover:bg-gray-50 dark:hover:bg-[#251a12]/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="size-9 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-xs">
                      JP
                    </div>
                    <div>
                      <div className="font-bold text-text-main dark:text-white">
                        Juan Pérez
                      </div>
                      <div className="text-text-muted text-xs">
                        juan@mototallerx.com
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                    Mecánico Jefe
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="size-2 rounded-full bg-green-500"></div>
                    <span className="text-text-main dark:text-gray-300 font-medium">
                      Activo
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-gray-400 hover:text-primary transition-colors p-2 hover:bg-gray-100 dark:hover:bg-white/5 rounded-full">
                    <Edit size={18} />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ConfigUsers;
