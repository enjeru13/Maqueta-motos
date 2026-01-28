import React from "react";
import { DollarSign, ClipboardList, AlertTriangle } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import StatCard from "../components/features/dashboard/StatCard";
import SalesChart from "../components/features/dashboard/SalesChart";
import DistributionChart from "../components/features/dashboard/DistributionChart"; // Importar nuevo componente
import RecentOrdersTable from "../components/features/dashboard/RecentOrdersTable";

const DashboardHome = () => {
  return (
    <DashboardLayout>
      <div className="max-w-300 mx-auto flex flex-col gap-8">
        {/* Page Heading */}
        <div className="flex flex-col gap-2 mt-4">
          <h1 className="text-3xl md:text-4xl font-black tracking-tight text-text-main dark:text-white">
            Dashboard Operativo
          </h1>
          <p className="text-base font-normal text-text-muted dark:text-gray-400">
            Resumen general de actividades, finanzas y estado del taller.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            Icon={DollarSign}
            label="Ingresos del día"
            value="$850.00"
            trend="up"
            trendValue="+15%"
            bgIconClass="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
            colorClass="text-[#07880e] dark:text-green-400 bg-green-50 dark:bg-green-900/20"
          />
          <StatCard
            Icon={ClipboardList}
            label="Órdenes activas"
            value="12"
            trend="up"
            trendValue="+2 hoy"
            bgIconClass="bg-primary/20 text-primary"
            colorClass="text-[#07880e] dark:text-green-400 bg-green-50 dark:bg-green-900/20"
          />
          <StatCard
            Icon={AlertTriangle}
            label="Stock crítico"
            value="5 ítems"
            trend="warning"
            trendValue="Atención"
            bgIconClass="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
            colorClass="text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20"
            isCritical={true}
          />
        </div>

        {/* Gráficas con Recharts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <SalesChart />
          <DistributionChart />
        </div>

        <RecentOrdersTable />
      </div>
    </DashboardLayout>
  );
};

export default DashboardHome;
