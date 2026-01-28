/* eslint-disable no-unused-vars */
import React from "react";
import { TrendingUp, AlertTriangle } from "lucide-react";

const StatCard = ({
  Icon,
  label,
  value,
  trend,
  trendValue,
  colorClass,
  bgIconClass,
  isCritical,
}) => {
  return (
    <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-[#1a120b] border border-border-light dark:border-border-dark shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
      {isCritical && (
        <div className="absolute right-0 top-0 w-16 h-16 bg-red-500/10 rounded-bl-full -mr-4 -mt-4"></div>
      )}

      <div className="flex justify-between items-start relative z-10">
        <div className={`p-2 rounded-lg ${bgIconClass}`}>
          <Icon size={24} />
        </div>

        {trend && (
          <span
            className={`flex items-center text-sm font-bold px-2 py-1 rounded-full ${colorClass}`}
          >
            {trend === "up" && <TrendingUp size={16} className="mr-1" />}
            {trend === "warning" && (
              <AlertTriangle size={16} className="mr-1" />
            )}
            {trendValue}
          </span>
        )}
      </div>

      <div className="mt-2 relative z-10">
        <p className="text-text-muted dark:text-[#a08b7a] text-sm font-medium">
          {label}
        </p>
        <p className="text-text-main dark:text-white text-3xl font-bold tracking-tight mt-1">
          {value}
        </p>
      </div>
    </div>
  );
};

export default StatCard;
