import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

const DashboardLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="flex h-screen w-full bg-background-light dark:bg-background-dark font-display overflow-hidden">
      {/* Overlay para cerrar el sidebar en móvil al hacer click fuera */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={closeSidebar}
        ></div>
      )}

      {/* Sidebar con lógica responsiva */}
      <Sidebar isOpen={isSidebarOpen} />

      <main className="flex-1 flex flex-col h-full relative min-w-0">
        <Header toggleSidebar={toggleSidebar} />
        <div className="flex-1 overflow-y-auto px-4 md:px-8 pb-10 scroll-smooth">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
