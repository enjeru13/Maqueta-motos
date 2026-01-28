import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { day: "1 Oct", value: 2000 },
  { day: "5 Oct", value: 3500 },
  { day: "10 Oct", value: 2800 },
  { day: "15 Oct", value: 4500 },
  { day: "20 Oct", value: 3800 },
  { day: "25 Oct", value: 5200 },
  { day: "30 Oct", value: 4170 },
];

const CashFlowChart = () => {
  return (
    <div className="bg-white dark:bg-[#1a120b] p-6 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-text-main dark:text-white">
            Flujo de Efectivo
          </h3>
          <p className="text-sm text-text-muted">Últimos 30 Días</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-text-main dark:text-white">
            $4,170
          </p>
          <p className="text-xs font-bold text-green-600 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full inline-block">
            Neto Positivo
          </p>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f27f0d" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#f27f0d" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#e5e7eb"
              opacity={0.3}
            />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#9ca3af" }}
              dy={10}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1c140d",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
              }}
              itemStyle={{ color: "#fff" }}
              formatter={(value) => [`$${value}`, "Saldo"]}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#f27f0d"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CashFlowChart;
