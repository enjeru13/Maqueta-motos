import React from "react";
import { Search, PlusCircle, LayoutGrid, ListFilter } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import KanbanColumn from "../components/features/orders/KanbanColumn";

// --- MOCK DATA ---
const kanbanData = {
  recibido: [
    {
      id: "#ORD-004",
      bike: "Honda XR 150",
      plate: "AB-123-CD",
      owner: "Juan Pérez",
      technicianImg:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAzMe01DmZwcRwagT9RfdQoPjB65T_Xb-2RTsG1YOzZ76ovnEMNJi7BjlFQ85dWcZ-IgrJn9mkQc3xn-sJ7Wd5vsivKgteWLMEa5EveaZ5Lx-SwbWpLfn9akxkEiPJhJqWyfh4fP1z-ItxPrKwmHoxauWVEDkAbFnqVaoZSZzCNMPK4w0qJQX9fmPb7CNvzKHCVUBZDkE-vybzWNNFmo1GTCHAd-e4aU0hKc-qBFRvn9T3uvJVo5fT2LbFfYxR6NNuvO-AoCKJ0v_A",
      technicianName: "Sin asignar",
      status: "received",
    },
    {
      id: "#ORD-008",
      bike: "Yamaha Crypton",
      plate: "JK-999-LM",
      owner: "Ana López",
      technicianInitials: "?",
      technicianName: "Pendiente",
      status: "received",
    },
    {
      id: "#ORD-009",
      bike: "Kawasaki Ninja 400",
      plate: "ZZ-111-AA",
      owner: "Pedro M.",
      technicianImg:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBu9rd2tUllbzHv9ElzTojAQkMegL6Ju0RnZCxbl9zwMqX2EUOIV1hkYca5xop4wkMhzZFuhbaX2RrVjhg2y0EigzoXOH_miwqf3V3spTVtU-hr0R_QFb36Mr3OOdJm9nupfGz1lwMT7k114Gy3yM-Ud_35-Z-zzmiwpUYePoUtgiYqfva8jGe1uV7nkGbSF84PPN12C8oLwmoKwj3-EK97xwXufksNXjE4P3dP3YAeyqi1lPLbJ5_JrX3KQt3q-dgAojyVO5-96xI",
      technicianName: "--",
      status: "received",
      urgent: true,
    },
  ],
  diagnostico: [
    {
      id: "#ORD-002",
      bike: "Honda PCX",
      plate: "OP-456-QR",
      owner: "Maria Garcia",
      technicianInitials: "MR",
      technicianName: "M. Ruiz",
      status: "diagnose",
      progress: 25,
      progressLabel: "Estimado",
      price: "45.00",
    },
  ],
  progreso: [
    {
      id: "#ORD-001",
      bike: "Yamaha MT-07",
      plate: "XY-789-ZT",
      owner: "Juan Pérez",
      technicianInitials: "CR",
      technicianName: "Carlos R.",
      status: "progress",
      progress: 60,
      price: "320.00",
    },
    {
      id: "#ORD-003",
      bike: "BMW GS 1200",
      plate: "BM-120-GS",
      owner: "Roberto G.",
      technicianInitials: "CR",
      technicianName: "Carlos R.",
      status: "progress",
      waiting: true,
      alert: "Falta filtro de aire original",
      opacity: true,
      price: "1,250.00",
    },
  ],
  listo: [
    {
      id: "#ORD-005",
      bike: "Suzuki Gixxer 150",
      plate: "SZ-333-PP",
      owner: "Luis Torres",
      technicianInitials: "MR",
      technicianName: "M. Ruiz",
      status: "completed",
      tags: ["Avisado"],
      price: "180.00",
    },
  ],
};

const ServiceOrders = () => {
  return (
    <DashboardLayout>
      <div className="flex flex-col h-[calc(100vh-140px)]">
        {" "}
        {/* Altura calculada para que el scroll sea interno */}
        {/* --- TOOLBAR ESPECÍFICA DE ESTA PÁGINA --- */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-border-light dark:border-border-dark pb-6">
          {/* Page Heading */}
          <div className="flex flex-col gap-2 mt-4">
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-text-main dark:text-white">
              Órdenes de Servicio
            </h1>
            <p className="text-base font-normal text-text-muted dark:text-gray-400">
              Gestión visual del taller y seguimiento de reparaciones.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input Específico */}
            <div className="relative group hidden sm:block">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors"
                size={20}
              />
              <input
                type="text"
                placeholder="Buscar por Modelo..."
                className="pl-10 pr-16 py-2.5 rounded-full bg-white dark:bg-[#2d2218] border border-border-light dark:border-border-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-64 lg:w-80 transition-shadow placeholder:text-gray-400 text-text-main dark:text-white"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 bg-gray-100 dark:bg-border-dark text-[10px] px-1.5 py-0.5 rounded text-gray-500 border border-gray-200 dark:border-gray-700">
                CMD+K
              </span>
            </div>

            {/* Botón Nueva Orden */}
            <button className="flex items-center gap-2 bg-primary hover:bg-[#d9720b] text-white px-5 py-2.5 rounded-full shadow-md shadow-primary/20 transition-all active:scale-95">
              <PlusCircle size={20} />
              <span className="text-sm font-semibold hidden sm:inline">
                Nueva Orden
              </span>
            </button>
          </div>
        </div>
        {/* --- KANBAN BOARD --- */}
        {/* Usamos overflow-x-auto para el scroll horizontal de columnas */}
        <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4">
          <div className="flex h-full gap-6 min-w-max">
            <KanbanColumn
              title="Recibido"
              count={3}
              color="gray"
              orders={kanbanData.recibido}
            />

            <KanbanColumn
              title="Diagnóstico"
              count={1}
              color="blue"
              orders={kanbanData.diagnostico}
            />

            <KanbanColumn
              title="En Progreso"
              count={2}
              color="primary"
              orders={kanbanData.progreso}
            />

            <KanbanColumn
              title="Listo"
              count={1}
              color="green"
              orders={kanbanData.listo}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ServiceOrders;
