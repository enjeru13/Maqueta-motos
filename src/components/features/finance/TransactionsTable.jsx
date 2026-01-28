import React from "react";
import { MoreVertical } from "lucide-react";

const transactions = [
  {
    id: 1,
    date: "Hoy, 10:30",
    desc: "Servicio #482 - Cambio Aceite",
    category: "Servicios",
    method: "Efectivo",
    amount: 85.0,
    type: "income",
  },
  {
    id: 2,
    date: "Ayer, 16:15",
    desc: "Compra Repuestos Honda",
    category: "Inventario",
    method: "Transferencia",
    amount: -420.0,
    type: "expense",
  },
  {
    id: 3,
    date: "24 Oct, 09:00",
    desc: "Pago Alquiler Local",
    category: "Fijos",
    method: "Transferencia",
    amount: -1200.0,
    type: "expense",
  },
  {
    id: 4,
    date: "23 Oct, 14:20",
    desc: "Venta Casco LS2",
    category: "Ventas",
    method: "Tarjeta",
    amount: 120.0,
    type: "income",
  },
];

const CategoryBadge = ({ category }) => {
  const styles = {
    Servicios:
      "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300",
    Inventario:
      "bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300",
    Fijos: "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300",
    Ventas:
      "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300",
  };
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${styles[category] || styles.Fijos}`}
    >
      {category}
    </span>
  );
};

const TransactionsTable = () => {
  return (
    <div className="bg-white dark:bg-[#1a120b] rounded-xl border border-border-light dark:border-border-dark shadow-sm overflow-hidden">
      <div className="flex items-center justify-between p-6 border-b border-border-light dark:border-border-dark">
        <h3 className="text-lg font-bold text-text-main dark:text-white">
          Movimientos Recientes
        </h3>
        <button className="text-primary text-sm font-bold hover:underline">
          Ver todo
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 dark:bg-[#322a21] text-text-muted font-medium">
            <tr>
              <th className="px-6 py-3">Fecha</th>
              <th className="px-6 py-3">Descripción</th>
              <th className="px-6 py-3">Categoría</th>
              <th className="px-6 py-3">Método</th>
              <th className="px-6 py-3 text-right">Monto</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800 text-text-main dark:text-gray-200">
            {transactions.map((t) => (
              <tr
                key={t.id}
                className="hover:bg-gray-50 dark:hover:bg-[#322a21]/50 transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap">{t.date}</td>
                <td className="px-6 py-4 font-medium">{t.desc}</td>
                <td className="px-6 py-4">
                  <CategoryBadge category={t.category} />
                </td>
                <td className="px-6 py-4 text-text-muted">{t.method}</td>
                <td
                  className={`px-6 py-4 text-right font-bold ${t.type === "income" ? "text-green-600" : "text-text-main dark:text-white"}`}
                >
                  {t.type === "income" ? "+" : "-"}$
                  {Math.abs(t.amount).toFixed(2)}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-gray-400 hover:text-text-main">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsTable;
