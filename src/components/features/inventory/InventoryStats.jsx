/* eslint-disable no-unused-vars */
import React from "react";
import { Package, DollarSign, AlertTriangle, TrendingUp } from "lucide-react";

const StatCard = ({ label, value, trend, icon: Icon, isCritical }) => {
  return (
    <div
      className={`
      flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-[#1a120b] border border-border-light dark:border-border-dark shadow-sm relative overflow-hidden
      ${isCritical ? "border-red-200 dark:border-red-900/50" : ""}
    `}
    >
      {isCritical && (
        <div className="absolute right-0 top-0 h-full w-1 bg-red-500"></div>
      )}

      <div className="flex justify-between items-start">
        <p
          className={`text-sm font-semibold uppercase tracking-wider ${isCritical ? "text-red-600 dark:text-red-400" : "text-text-muted dark:text-gray-400"}`}
        >
          {label}
        </p>
        <Icon
          className={
            isCritical ? "text-red-500" : "text-text-muted dark:text-gray-400"
          }
          size={24}
        />
      </div>

      <div className="flex items-baseline gap-2 mt-1">
        <p className="text-text-main dark:text-white text-3xl font-bold leading-tight">
          {value}
        </p>
        <span
          className={`
            text-xs font-medium px-2 py-0.5 rounded-full flex items-center gap-1
            ${
              isCritical
                ? "text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30"
                : "text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30"
            }
        `}
        >
          {!isCritical && <TrendingUp size={12} />}
          {trend}
        </span>
      </div>
    </div>
  );
};

const InventoryStats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <StatCard
        label="Total Items"
        value="1,245"
        trend="+5% este mes"
        icon={Package}
      />
      <StatCard
        label="Valor Inventario"
        value="$45,200"
        trend="+2% vs mes anterior"
        icon={DollarSign}
      />
      <StatCard
        label="Stock Crítico"
        value="12"
        trend="Requiere atención"
        icon={AlertTriangle}
        isCritical={true}
      />
    </div>
  );
};

export default InventoryStats;
