/* eslint-disable no-unused-vars */
import React from "react";
import { MoreHorizontal, Plus } from "lucide-react";
import OrderCard from "./OrderCard";

const KanbanColumn = ({ title, count, color, orders, icon: Icon }) => {
  // Mapeo de colores para el badge
  const colorStyles = {
    gray: "bg-gray-400",
    blue: "bg-blue-500",
    primary: "bg-primary",
    green: "bg-green-500",
  };

  const badgeStyles = {
    gray: "bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300",
    blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
    primary:
      "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300",
    green:
      "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300",
  };

  return (
    <div className="flex flex-col w-80 h-full shrink-0">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <div
            className={`size-2 rounded-full ${colorStyles[color] || "bg-gray-400"}`}
          ></div>
          <h3 className="font-bold text-text-main dark:text-white uppercase text-xs tracking-wider">
            {title}
          </h3>
          <span
            className={`${badgeStyles[color] || badgeStyles.gray} text-[10px] px-2 py-0.5 rounded-full font-bold`}
          >
            {count}
          </span>
        </div>
        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
          <MoreHorizontal size={18} />
        </button>
      </div>

      {/* Column Body (Droppable Area) */}
      <div className="flex-1 bg-[#f4ede7]/50 dark:bg-[#1a120b]/50 rounded-xl p-3 flex flex-col gap-3 overflow-y-auto border border-dashed border-border-light dark:border-border-dark scroll-smooth">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}

        {/* Botón fantasma para agregar rápido */}
        <button className="flex flex-col items-center justify-center w-full h-12 mt-2 rounded-lg border border-dashed border-border-light dark:border-border-dark text-gray-400 hover:text-primary hover:border-primary transition-colors shrink-0">
          <Plus size={20} />
        </button>
      </div>
    </div>
  );
};

export default KanbanColumn;
