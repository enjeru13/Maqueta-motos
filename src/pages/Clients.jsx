import React from "react";
import { Plus } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import ClientStats from "../components/features/clients/ClientStats";
import ClientFilters from "../components/features/clients/ClientFilters";
import ClientTable from "../components/features/clients/ClientTable";

const Clients = () => {
  return (
    <DashboardLayout>
      <div className="w-full max-w-300 mx-auto flex flex-col gap-6">
        {/* Header de Página */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Page Heading */}
          <div className="flex flex-col gap-2 mt-4">
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-text-main dark:text-white">
              Directorio de Clientes
            </h1>
            <p className="text-base font-normal text-text-muted dark:text-gray-400">
              Gestiona tu base de clientes y comunícate por WhatsApp.
            </p>
          </div>
          <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold py-2.5 px-5 rounded-lg shadow-sm shadow-primary/30 transition-all active:scale-95">
            <Plus size={20} />
            <span>Nuevo Cliente</span>
          </button>
        </div>

        {/* Componentes modulares */}
        <ClientStats />
        <ClientFilters />

        {/* Tabla (Flex-1 para que ocupe el resto si es necesario, aunque en layouts con scroll interno se maneja diferente) */}
        <div className="flex-1">
          <ClientTable />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Clients;
