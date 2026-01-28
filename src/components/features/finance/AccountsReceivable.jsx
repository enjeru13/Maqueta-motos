import React from "react";
import { AlertTriangle, ArrowRight } from "lucide-react";

const debtors = [
  {
    id: 1,
    name: "Carlos Ruiz",
    order: "#390",
    daysOverdue: 5,
    dateLimit: "20 Oct",
    amount: 450.0,
    status: "overdue",
  },
  {
    id: 2,
    name: "Ana Gomez",
    order: "#412",
    daysOverdue: 2,
    dateLimit: "23 Oct",
    amount: 320.0,
    status: "overdue",
  },
  {
    id: 3,
    name: "MotoRider Club",
    order: "Mensualidad",
    dateLimit: "26 Oct",
    amount: 430.0,
    status: "due_soon",
  },
];

const DebtorCard = ({ debtor }) => {
  const isOverdue = debtor.status === "overdue";

  return (
    <div
      className={`bg-white dark:bg-[#322a21] border rounded-lg p-4 shadow-sm relative group ${
        isOverdue
          ? "border-red-200 dark:border-red-900/50"
          : "border-border-light dark:border-gray-700 opacity-80"
      }`}
    >
      {isOverdue && (
        <div className="absolute right-4 top-4">
          <span className="inline-block size-2 rounded-full bg-red-500 animate-pulse"></span>
        </div>
      )}

      <div className="flex items-center gap-3 mb-3">
        <div className="size-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center font-bold text-text-main dark:text-white text-xs">
          {debtor.name.substring(0, 2).toUpperCase()}
        </div>
        <div>
          <p className="text-sm font-bold text-text-main dark:text-white">
            {debtor.name}
          </p>
          <p className="text-xs text-text-muted">Orden {debtor.order}</p>
        </div>
      </div>

      <div className="flex justify-between items-end mb-3">
        <div>
          <p
            className={`text-xs font-medium ${isOverdue ? "text-red-600" : "text-orange-600"}`}
          >
            {isOverdue
              ? `Vencido hace ${debtor.daysOverdue} días`
              : "Vence mañana"}
          </p>
          <p className="text-xs text-text-muted">Límite: {debtor.dateLimit}</p>
        </div>
        <p className="text-lg font-bold text-text-main dark:text-white">
          ${debtor.amount.toFixed(2)}
        </p>
      </div>

      <button
        className={`w-full py-2 rounded font-bold text-sm transition-colors ${
          isOverdue
            ? "bg-primary/10 hover:bg-primary/20 text-primary"
            : "bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-text-main dark:text-gray-200"
        }`}
      >
        {isOverdue ? "Registrar Pago" : "Recordar"}
      </button>
    </div>
  );
};

const AccountsReceivable = () => {
  return (
    <div className="lg:col-span-1 flex flex-col gap-6 h-full">
      <div className="bg-white dark:bg-[#1a120b] rounded-xl border border-border-light dark:border-border-dark shadow-sm flex flex-col h-full">
        <div className="p-6 border-b border-border-light dark:border-border-dark">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-bold text-text-main dark:text-white">
              Cuentas por Cobrar
            </h3>
            <div className="bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-400 px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
              <AlertTriangle size={14} /> 3 Vencidas
            </div>
          </div>
          <p className="text-sm text-text-muted">
            Clientes con saldo pendiente
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          {debtors.map((debtor) => (
            <DebtorCard key={debtor.id} debtor={debtor} />
          ))}
        </div>

        <div className="p-4 border-t border-border-light dark:border-border-dark text-center">
          <a
            href="#"
            className="text-sm text-text-muted hover:text-primary font-medium flex items-center justify-center gap-1"
          >
            Ver todas las cuentas <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default AccountsReceivable;
