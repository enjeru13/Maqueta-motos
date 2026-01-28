import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  { name: "Repuestos", value: 65, color: "#f27f0d" }, // Naranja (Primary)
  { name: "Mano de Obra", value: 35, color: "#e8dbce" }, // Beige (Border light)
];

const DistributionChart = () => {
  return (
    <div className="lg:col-span-1 rounded-xl bg-white dark:bg-[#1a120b] border border-border-light dark:border-border-dark shadow-sm p-6 flex flex-col h-100">
      <h3 className="text-text-main dark:text-white text-lg font-bold mb-1">
        Distribución
      </h3>
      <p className="text-text-muted dark:text-[#cc9c69] text-sm mb-4">
        Ingresos por categoría
      </p>

      <div className="flex-1 w-full min-h-0 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#1c140d",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
              }}
              itemStyle={{ color: "#fff" }}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="circle"
              wrapperStyle={{ paddingTop: "20px" }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Texto central del Donut */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-12">
          <span className="text-3xl font-bold text-text-main dark:text-white">
            65%
          </span>
          <span className="text-xs font-medium text-text-muted">Repuestos</span>
        </div>
      </div>
    </div>
  );
};

export default DistributionChart;
