/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/static-components */
import React, { useState, useEffect } from "react";
import {
  Save,
  Store,
  Users,
  Receipt,
  MessageCircle,
  Wrench,
  X,
} from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import ConfigProfile from "../components/features/settings/ConfigProfile";
import ConfigUsers from "../components/features/settings/ConfigUsers";
import ConfigFinance from "../components/features/settings/ConfigFinance";
import ConfigWhatsapp from "../components/features/settings/ConfigWhatsapp";
import ConfigOperations from "../components/features/settings/ConfigOperations";

const Settings = () => {
  const [activeSection, setActiveSection] = useState("perfil");

  // Función para scroll suave
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const rect = element.getBoundingClientRect();
      const absoluteTop = rect.top + window.scrollY;
      // Ajustamos el offset un poco menos ya que no hay header sticky
      const offsetPosition = absoluteTop - 40;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(id);
    }
  };

  // Botón de Navegación Interna (Alineado)
  const NavButton = ({ id, icon: Icon, label }) => {
    const isActive = activeSection === id;
    return (
      <button
        onClick={() => scrollToSection(id)}
        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative ${
          isActive
            ? "bg-primary text-white shadow-md shadow-primary/20"
            : "hover:bg-gray-100 dark:hover:bg-[#2c2016] text-gray-500 dark:text-gray-400"
        }`}
      >
        <Icon
          size={20}
          strokeWidth={isActive ? 2.5 : 2}
          className={`shrink-0 transition-colors ${isActive ? "text-white" : "group-hover:text-text-main dark:group-hover:text-white"}`}
        />
        <span
          className={`text-sm font-medium leading-none ${isActive ? "text-white" : "group-hover:text-text-main dark:group-hover:text-white"}`}
        >
          {label}
        </span>
      </button>
    );
  };

  return (
    <DashboardLayout>
      <div className="flex min-h-full">
        {/* --- INTERNAL SIDEBAR (Sticky solo en Desktop para navegación) --- */}
        {/* Mantenemos este sticky porque está dentro del layout y no molesta al sidebar principal */}
        <aside className="hidden xl:block w-72 shrink-0 pr-8 sticky top-0 h-[calc(100vh-40px)] overflow-y-auto pt-6">
          <div className="mb-8 pl-4">
            <h2 className="text-lg font-black text-text-main dark:text-white uppercase tracking-widest opacity-40">
              Ajustes
            </h2>
          </div>
          <nav className="space-y-1">
            <NavButton id="perfil" icon={Store} label="Perfil del Taller" />
            <NavButton id="usuarios" icon={Users} label="Usuarios y Roles" />
            <NavButton
              id="finanzas"
              icon={Receipt}
              label="Impuestos y Moneda"
            />
            <NavButton
              id="whatsapp"
              icon={MessageCircle}
              label="WhatsApp Config"
            />
            <NavButton id="stock" icon={Wrench} label="Stock y Servicios" />
          </nav>
        </aside>

        {/* --- CONTENIDO PRINCIPAL --- */}
        <div className="flex-1 pb-20 w-full min-w-0">
          {/* Header NORMAL (Ya no es sticky) */}
          <div className="py-4 mb-8 border-b border-transparent">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {/* Page Heading */}
              <div className="flex flex-col gap-2">
                <h1 className="text-3xl md:text-4xl font-black tracking-tight text-text-main dark:text-white">
                  Configuración del Sistema
                </h1>
                {/* En settings a veces no hay subtítulo, pero si quieres uno consistente: */}
                <p className="text-base font-normal text-text-muted dark:text-gray-400">
                  Ajustes generales, perfiles y preferencias de la aplicación.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 text-sm font-bold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-text-main dark:text-white">
                  <X size={18} />
                  Cancelar
                </button>
                <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-text-main dark:bg-white text-white dark:text-text-main text-sm font-bold hover:bg-black dark:hover:bg-gray-200 transition-all shadow-lg active:scale-95">
                  <Save size={18} />
                  Guardar Cambios
                </button>
              </div>
            </div>
          </div>

          {/* Secciones */}
          <div className="max-w-4xl space-y-12">
            <ConfigProfile />
            <ConfigUsers />
            <ConfigFinance />
            <ConfigWhatsapp />
            <ConfigOperations />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
