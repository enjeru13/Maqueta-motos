/* eslint-disable no-unused-vars */
import React from "react";
import { Users, UserPlus, UserCheck } from "lucide-react";

const StatCard = ({ label, value, subtext, icon: Icon, colorStyles }) => {
  return (
    <div className="bg-white dark:bg-[#1a120b] p-6 rounded-xl border border-border-light dark:border-border-dark shadow-sm flex items-start justify-between">
      <div>
        <p className="text-text-muted dark:text-gray-400 text-sm font-medium mb-1">
          {label}
        </p>
        <h3 className="text-3xl font-bold text-text-main dark:text-white">
          {value}
        </h3>
        <p
          className={`text-xs font-medium mt-2 flex items-center gap-1 ${colorStyles.text}`}
        >
          {subtext}
        </p>
      </div>
      <div className={`p-3 rounded-lg ${colorStyles.bg} ${colorStyles.icon}`}>
        <Icon size={24} />
      </div>
    </div>
  );
};

const ClientStats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <StatCard
        label="Total Clientes"
        value="842"
        subtext="+12 este mes"
        icon={Users}
        colorStyles={{
          bg: "bg-blue-50 dark:bg-blue-900/20",
          icon: "text-blue-600 dark:text-blue-400",
          text: "text-green-600",
        }}
      />
      <StatCard
        label="Nuevos (Oct)"
        value="24"
        subtext="15% conversión"
        icon={UserPlus}
        colorStyles={{
          bg: "bg-orange-50 dark:bg-orange-900/20",
          icon: "text-orange-600 dark:text-orange-400",
          text: "text-orange-600",
        }}
      />
      <StatCard
        label="Activos Recientes"
        value="156"
        subtext="En los últimos 30 días"
        icon={UserCheck}
        colorStyles={{
          bg: "bg-green-50 dark:bg-green-900/20",
          icon: "text-green-600 dark:text-green-400",
          text: "text-text-muted",
        }}
      />
    </div>
  );
};

export default ClientStats;
