import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Importamos tus páginas
import DashboardHome from "./pages/DashboardHome";
import ServiceOrders from "./pages/ServiceOrders";
import Inventory from "./pages/Inventory";
import Finance from "./pages/Finance";
import Clients from "./pages/Clients";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirección: Si entran a la raíz "/", los mandamos al dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Rutas Principales */}
        <Route path="/dashboard" element={<DashboardHome />} />
        <Route path="/ordenes" element={<ServiceOrders />} />
        <Route path="/inventario" element={<Inventory />} />
        <Route path="/finanzas" element={<Finance />} />
        <Route path="/clientes" element={<Clients />} />
        <Route path="/configuracion" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}
