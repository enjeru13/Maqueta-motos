/* eslint-disable no-unused-vars */
import React from "react";
import { NavLink } from "react-router-dom"; // Importamos NavLink
import {
  LayoutDashboard,
  Wrench,
  Package,
  Banknote,
  Users,
  Settings,
} from "lucide-react";

// NavItem ahora usa NavLink y detecta el estado "isActive" automáticamente
const NavItem = ({ Icon, label, to }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
          isActive
            ? "bg-primary text-white shadow-md"
            : "text-text-muted dark:text-[#d0bba6] hover:bg-[#f4ede7] dark:hover:bg-[#2d2218]"
        }`
      }
    >
      {/* Usamos una render prop para cambiar el color del icono */}
      {({ isActive }) => (
        <>
          <Icon
            size={20}
            className={
              isActive
                ? "text-white"
                : "group-hover:text-primary transition-colors"
            }
          />
          <span className="text-sm font-medium">{label}</span>
        </>
      )}
    </NavLink>
  );
};

const Sidebar = ({ isOpen }) => {
  return (
    <aside
      className={`
      fixed inset-y-0 left-0 z-30 w-64 bg-[#fcfaf8] dark:bg-[#1a120b] border-r border-border-light dark:border-border-dark flex flex-col transition-transform duration-300 ease-in-out
      lg:translate-x-0 lg:static lg:inset-auto lg:h-full lg:shrink-0
      ${isOpen ? "translate-x-0" : "-translate-x-full"}
    `}
    >
      {/* HEADER */}
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div
            className="bg-center bg-no-repeat bg-cover rounded-lg size-10 shadow-sm"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAdOS9P-IudBaaMGKlWbDY5CN1AQRYNW-9lj21F-VProCeGDHfHNbkSuCQGaOjkWaBQZ6scjxqWRghsR3LwBHt3imk5Q2hOWfGVWaKlSPJZXNnsTwP7PkwirCuu_KVnMIcKEPAmnsmPa6dV3fcughqjG3eNNP_2bQ1R0kncAIoLDWsGsOwEibcC8R09Vt-2jhhnL_0PahSup5zZU3dqxUmD_ECYT8CODTar9hfv_Lrx_2E6yEHKugXh1hhz851bZpLHjlbdDZulezU")',
            }}
          ></div>
          <div className="flex flex-col">
            <h1 className="text-lg font-bold leading-none tracking-tight text-text-main dark:text-white">
              MotoManager
            </h1>
            <p className="text-text-muted dark:text-[#cc9c69] text-xs font-medium mt-1">
              Gestión Integral
            </p>
          </div>
        </div>
      </div>

      {/* NAVEGACIÓN (Rutas reales) */}
      <nav className="flex-1 px-4 py-2 flex flex-col gap-2 overflow-y-auto">
        <NavItem Icon={LayoutDashboard} label="Dashboard" to="/dashboard" />
        <NavItem Icon={Wrench} label="Órdenes de Servicio" to="/ordenes" />
        <NavItem Icon={Package} label="Inventario" to="/inventario" />
        <NavItem Icon={Banknote} label="Finanzas" to="/finanzas" />
        <NavItem Icon={Users} label="Clientes" to="/clientes" />
      </nav>

      {/* FOOTER */}
      <div className="p-4 border-t border-border-light dark:border-border-dark">
        <NavItem Icon={Settings} label="Configuración" to="/configuracion" />

        <div className="flex items-center gap-3 px-3 pt-2 mt-2">
          <div
            className="size-8 rounded-full bg-gray-200 bg-center bg-cover border border-white dark:border-gray-700"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDyIHJD19MgpMhYUS0vlf_vM2gFVxzZweFx8vTp3ESY-POOOmubb4tuuFwnx-K5MhOkBnr6_nXsDcdNEbI3mE8okGyldfFe1we8W2zv0yQi87-IbvKuwpAH-Y8CVs75Ew0wLy3aPl9ymNZXcZsCc5YvmJDKBj7vceT71dM9AlnNn6WE7T3zhxxc31ou2U6IaNdwnU7TfxQ90Vbr4wePzSLISw2qePaH_unCUStlXbbzy79mJtrKrhi0xixK5AjcjRjXBuPBbq4pPM4")',
            }}
          ></div>
          <div className="flex flex-col">
            <p className="text-sm font-semibold text-text-main dark:text-white">
              Jose A.
            </p>
            <p className="text-xs text-text-muted dark:text-[#cc9c69]">
              Jefe de Taller
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
