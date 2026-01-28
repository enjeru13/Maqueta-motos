/* eslint-disable no-unused-vars */
import React from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";

const StatCard = ({
  label,
  value,
  subtext,
  trend,
  icon: Icon,
  colorStyles,
}) => {
  return (
    <div
      className={`bg-white dark:bg-[#1a120b] rounded-xl p-6 border border-border-light dark:border-border-dark shadow-sm flex flex-col gap-2 relative overflow-hidden ${colorStyles.border || ""}`}
    >
      {/* Icono de fondo decorativo para la tarjeta de alerta */}
      {colorStyles.isAlert && (
        <div className="absolute right-0 top-0 p-6 opacity-5 pointer-events-none">
          <Icon size={100} className="text-primary" />
        </div>
      )}

      <div className="flex justify-between items-start z-10">
        <p className="text-text-muted dark:text-gray-400 text-sm font-medium">
          {label}
        </p>
        <div
          className={`p-1.5 rounded ${colorStyles.iconBg} ${colorStyles.iconColor}`}
        >
          <Icon size={20} />
        </div>
      </div>

      <p
        className={`text-3xl font-bold tracking-tight z-10 ${colorStyles.valueColor || "text-text-main dark:text-white"}`}
      >
        {value}
      </p>

      <div
        className={`flex items-center gap-1 text-sm font-medium z-10 ${colorStyles.trendColor}`}
      >
        {trend === "up" && <TrendingUp size={16} />}
        {trend === "down" && <TrendingDown size={16} />}
        <span>{subtext}</span>
      </div>
    </div>
  );
};

const FinanceStats = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Saldo Actual"
        value="$12,450.00"
        subtext="+12% vs mes anterior"
        trend="up"
        icon={Wallet}
        colorStyles={{
          iconBg: "bg-blue-50 dark:bg-blue-900/20",
          iconColor: "text-blue-600 dark:text-blue-400",
          trendColor: "text-green-600",
        }}
      />
      <StatCard
        label="Ingresos (Mes)"
        value="$8,320.00"
        subtext="+5% objetivo mensual"
        trend="up"
        icon={ArrowDownLeft}
        colorStyles={{
          iconBg: "bg-green-50 dark:bg-green-900/20",
          iconColor: "text-green-600 dark:text-green-400",
          trendColor: "text-green-600",
        }}
      />
      <StatCard
        label="Egresos (Mes)"
        value="$4,150.00"
        subtext="-2% vs mes anterior"
        trend="down"
        icon={ArrowUpRight}
        colorStyles={{
          iconBg: "bg-red-50 dark:bg-red-900/20",
          iconColor: "text-red-600 dark:text-red-400",
          trendColor: "text-text-muted",
        }}
      />
      <StatCard
        label="Por Cobrar (Vencido)"
        value="$1,200.00"
        subtext="3 clientes en mora"
        icon={AlertTriangle}
        colorStyles={{
          iconBg: "bg-primary/10",
          iconColor: "text-primary",
          valueColor: "text-primary",
          trendColor: "text-primary font-bold",
          border: "border-orange-200 dark:border-orange-900/30",
          isAlert: true,
        }}
      />
    </div>
  );
};

export default FinanceStats;
