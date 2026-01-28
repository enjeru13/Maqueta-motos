import React from "react";
import { Edit, MoreVertical, ChevronLeft, ChevronRight } from "lucide-react";

// Mock Data
const products = [
  {
    id: "BR-001",
    name: "Pastillas de Freno Delanteras",
    desc: "Cerámica, Universal",
    category: "Frenos",
    stock: 2,
    price: 15.0,
    status: "critical",
  },
  {
    id: "OL-5W40",
    name: "Aceite Sintético 5W40",
    desc: "1 Litro, Motul",
    category: "Aceites",
    stock: 45,
    price: 12.5,
    status: "ok",
  },
  {
    id: "CH-520",
    name: "Cadena Reforzada 520",
    desc: "O-Ring, Dorada",
    category: "Transmisión",
    stock: 3,
    price: 28.0,
    status: "critical",
  },
  {
    id: "TR-110",
    name: "Caucho Trasero 110/90-17",
    desc: "Doble Propósito",
    category: "Cauchos",
    stock: 8,
    price: 45.0,
    status: "ok",
  },
  {
    id: "SP-NGK",
    name: "Bujía NGK Iridium",
    desc: "Alto Rendimiento",
    category: "Motor",
    stock: 120,
    price: 8.0,
    status: "ok",
  },
  {
    id: "FL-AIR",
    name: "Filtro de Aire Deportivo",
    desc: "Lavable",
    category: "Motor",
    stock: 15,
    price: 35.0,
    status: "ok",
  },
];

const StatusBadge = ({ status }) => {
  if (status === "critical") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 dark:bg-red-900/30 px-3 py-1 text-xs font-bold text-red-700 dark:text-red-400 ring-1 ring-inset ring-red-600/10">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
        </span>
        Reponer
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
      Disponible
    </span>
  );
};

const CategoryBadge = ({ category }) => {
  const colors = {
    Frenos: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
    Aceites:
      "bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-500",
    Transmisión:
      "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400",
    Cauchos:
      "bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400",
    Motor:
      "bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400",
  };

  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium ${colors[category] || "bg-gray-100 text-gray-600"}`}
    >
      {category}
    </span>
  );
};

const InventoryTable = () => {
  return (
    <div className="flex flex-col rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-[#1a120b] shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-200">
          <thead className="bg-gray-50 dark:bg-[#282018]">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-text-muted dark:text-gray-400 uppercase tracking-wider w-25">
                Código
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-text-muted dark:text-gray-400 uppercase tracking-wider w-70">
                Producto
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-text-muted dark:text-gray-400 uppercase tracking-wider w-35">
                Categoría
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-text-muted dark:text-gray-400 uppercase tracking-wider w-30">
                Stock
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-text-muted dark:text-gray-400 uppercase tracking-wider w-30">
                Precio
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-text-muted dark:text-gray-400 uppercase tracking-wider w-40">
                Estado
              </th>
              <th className="px-6 py-4 text-right text-xs font-bold text-text-muted dark:text-gray-400 uppercase tracking-wider w-25">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light dark:divide-border-dark">
            {products.map((product) => (
              <tr
                key={product.id}
                className="group hover:bg-gray-50 dark:hover:bg-[#282018] transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-main dark:text-white">
                  {product.id}
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-text-main dark:text-white">
                      {product.name}
                    </span>
                    <span className="text-xs text-text-muted dark:text-gray-500">
                      {product.desc}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <CategoryBadge category={product.category} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-text-main dark:text-white font-mono">
                  {product.stock}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-text-main dark:text-white font-mono">
                  ${product.price.toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge status={product.status} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-text-muted hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-colors p-1">
                    <Edit size={18} />
                  </button>
                  <button className="text-text-muted hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-colors p-1 ml-1">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between border-t border-border-light dark:border-border-dark bg-white dark:bg-[#1a120b] px-4 py-3 sm:px-6">
        <div className="hidden sm:flex flex-1 sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-text-muted dark:text-gray-400">
              Mostrando <span className="font-medium">1</span> a{" "}
              <span className="font-medium">6</span> de{" "}
              <span className="font-medium">1245</span> resultados
            </p>
          </div>
          <div>
            <nav
              className="isolate inline-flex -space-x-px rounded-md shadow-sm"
              aria-label="Pagination"
            >
              <a
                href="#"
                className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 dark:ring-border-dark hover:bg-gray-50 dark:hover:bg-[#282018] focus:z-20 focus:outline-offset-0"
              >
                <span className="sr-only">Anterior</span>
                <ChevronLeft size={20} />
              </a>
              <a
                href="#"
                aria-current="page"
                className="relative z-10 inline-flex items-center bg-primary px-4 py-2 text-sm font-semibold text-white focus:z-20 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                1
              </a>
              <a
                href="#"
                className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-text-main dark:text-gray-200 ring-1 ring-inset ring-gray-300 dark:ring-border-dark hover:bg-gray-50 dark:hover:bg-[#282018] focus:z-20 focus:outline-offset-0"
              >
                2
              </a>
              <a
                href="#"
                className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-text-main dark:text-gray-200 ring-1 ring-inset ring-gray-300 dark:ring-border-dark hover:bg-gray-50 dark:hover:bg-[#282018] focus:z-20 focus:outline-offset-0"
              >
                3
              </a>
              <span className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-400 ring-1 ring-inset ring-gray-300 dark:ring-border-dark focus:outline-offset-0">
                ...
              </span>
              <a
                href="#"
                className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 dark:ring-border-dark hover:bg-gray-50 dark:hover:bg-[#282018] focus:z-20 focus:outline-offset-0"
              >
                <span className="sr-only">Siguiente</span>
                <ChevronRight size={20} />
              </a>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryTable;
