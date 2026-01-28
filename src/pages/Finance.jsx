import React from "react";
import { Download, PlusCircle, MinusCircle, ChevronDown } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import FinanceStats from "../components/features/finance/FinanceStats";
import CashFlowChart from "../components/features/finance/CashFlowChart";
import TransactionsTable from "../components/features/finance/TransactionsTable";
import AccountsReceivable from "../components/features/finance/AccountsReceivable";

const Finance = () => {
  return (
    <DashboardLayout>
      <div className="w-full max-w-300 mx-auto flex flex-col gap-6">
        {/* Header de Página */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-gray-200 dark:border-gray-800">
          {/* Page Heading */}
          <div className="flex flex-col gap-2 mt-4">
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-text-main dark:text-white">
              Finanzas y Flujo
            </h1>
            <p className="text-base font-normal text-text-muted dark:text-gray-400">
              Gestión de ingresos, egresos y control de mora.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Selector de Periodo */}
            <div className="relative">
              <select className="appearance-none bg-white dark:bg-[#1a120b] border border-border-light dark:border-border-dark text-text-main dark:text-gray-200 text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 pr-8 cursor-pointer">
                <option>Este Mes (Oct)</option>
                <option>Mes Pasado (Sep)</option>
                <option>Este Año</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-text-muted">
                <ChevronDown size={16} />
              </div>
            </div>

            <button className="flex items-center justify-center gap-2 bg-[#f4ede7] dark:bg-[#3d3228] hover:bg-gray-200 dark:hover:bg-[#4d3f32] text-text-main dark:text-white rounded-lg h-10 px-4 text-sm font-bold transition-colors">
              <Download size={18} />
              <span className="hidden sm:inline">Exportar</span>
            </button>
          </div>
        </div>

        {/* KPIs */}
        <FinanceStats />

        {/* Layout Grid Principal (2 Cols Izquierda + 1 Col Derecha) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Columna Izquierda: Acciones + Chart + Tabla */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Botones de Acción Rápida */}
            <div className="bg-white dark:bg-[#1a120b] p-6 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
              <h3 className="text-lg font-bold mb-4 text-text-main dark:text-white">
                Acciones Rápidas
              </h3>
              <div className="flex flex-wrap gap-4">
                <button className="flex-1 min-w-50 bg-primary hover:bg-primary/90 text-white rounded-lg h-12 px-6 font-bold flex items-center justify-center gap-2 transition-all shadow-md shadow-orange-500/20">
                  <PlusCircle size={20} />
                  Registrar Ingreso
                </button>
                <button className="flex-1 min-w-50 bg-white dark:bg-[#2d241b] border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-text-main dark:text-gray-200 rounded-lg h-12 px-6 font-bold flex items-center justify-center gap-2 transition-all">
                  <MinusCircle size={20} />
                  Registrar Gasto
                </button>
              </div>
            </div>

            <CashFlowChart />
            <TransactionsTable />
          </div>

          {/* Columna Derecha: Cuentas por Cobrar */}
          <AccountsReceivable />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Finance;
