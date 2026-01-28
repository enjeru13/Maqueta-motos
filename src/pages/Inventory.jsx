import React from "react";
import { Download, Plus } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import InventoryStats from "../components/features/inventory/InventoryStats";
import InventoryFilters from "../components/features/inventory/InventoryFilters";
import InventoryTable from "../components/features/inventory/InventoryTable";

const Inventory = () => {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 max-w-300 mx-auto">
        {/* Page Heading & Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          {/* Page Heading */}
          <div className="flex flex-col gap-2 mt-4">
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-text-main dark:text-white">
              Inventario de Repuestos
            </h1>
            <p className="text-base font-normal text-text-muted dark:text-gray-400">
              Gestión de stock, precios y alertas de reposición.
            </p>
          </div>

          <div className="flex gap-3">
            <button className="flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-white dark:bg-[#1a120b] border border-border-light dark:border-border-dark text-text-main dark:text-white text-sm font-bold shadow-sm hover:bg-gray-50 dark:hover:bg-[#332a20] transition-colors">
              <Download size={20} />
              <span className="hidden sm:inline">Exportar</span>
            </button>
            <button className="flex items-center justify-center gap-2 rounded-lg h-10 px-6 bg-primary text-white text-sm font-bold shadow-md hover:bg-[#d66e0b] transition-colors">
              <Plus size={20} />
              <span>Agregar Repuesto</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <InventoryStats />

        {/* Filters */}
        <InventoryFilters />

        {/* Table */}
        <InventoryTable />
      </div>
    </DashboardLayout>
  );
};

export default Inventory;
