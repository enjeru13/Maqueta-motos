import React from "react";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const data = [
  { name: 'Ene', total: 1500 },
  { name: 'Feb', total: 2300 },
  { name: 'Mar', total: 1800 },
  { name: 'Abr', total: 3200 },
  { name: 'May', total: 2500 },
  { name: 'Jun', total: 3800 },
  { name: 'Jul', total: 4250 },
];

const SalesChart = () => {
  return (
    <div className="lg:col-span-2 rounded-xl bg-white dark:bg-[#1a120b] border border-border-light dark:border-border-dark shadow-sm p-6 flex flex-col h-100">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-text-main dark:text-white text-lg font-bold">Ventas Mensuales</h3>
          <p className="text-text-muted dark:text-[#cc9c69] text-sm">Ingresos brutos</p>
        </div>
        <div className="text-text-main dark:text-white text-2xl font-bold">$24,500</div>
      </div>

      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" opacity={0.5} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#9c7349', fontSize: 12 }} 
              dy={10}
            />
            <Tooltip 
              cursor={{ fill: 'transparent' }}
              contentStyle={{ 
                backgroundColor: '#1c140d', 
                border: 'none', 
                borderRadius: '8px', 
                color: '#fff' 
              }}
              itemStyle={{ color: '#fff' }}
              formatter={(value) => [`$${value}`, "Ventas"]}
            />
            <Bar 
              dataKey="total" 
              fill="#f27f0d" 
              radius={[4, 4, 0, 0]} 
              barSize={40}
              activeBar={{ fill: '#d96d00' }} // Color hover
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesChart;