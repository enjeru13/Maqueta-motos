import React from "react";
import { MessageCircle, History } from "lucide-react";

const clients = [
  {
    id: 1,
    name: "Juan Pérez",
    phone: "+52 55 1234 5678",
    plate: "XKJ-90",
    lastVisit: "10 Oct 2023",
    reason: "Cambio de aceite",
    initials: "JP",
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  },
  {
    id: 2,
    name: "María López",
    phone: "+52 55 9876 5432",
    plate: "MOTO-22",
    lastVisit: "Hace 2 días",
    reason: "Revisión frenos",
    initials: "ML",
    color:
      "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  },
  {
    id: 3,
    name: "Carlos Ruiz",
    phone: "+52 55 1111 2222",
    plate: "YTR-55",
    lastVisit: "15 Sep 2023",
    reason: "Ajuste cadena",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCILI304CWcyPkLz52KfKrJ93FEaCQNEAodv2tiHxveYKovJpmsBLsdfr2OVq7knA87LhbrBz6HFkh7p6fHFa0FeBD6s_bDw6mLA-xzf-zKu-QfD14lm0Wca8miV6BvzW3i34Heg0biSShcgokHhbOZatMjTHx-HXJE8MVdpa7mpbxUfTtdyT3zN79pxm14kvKg5zOkSvigDhTgixPzUsfN4-128fQ8qiHYaG4msaw-P6CltcrfqqumAEOTk_vwmPXDPJg_NnjvTXE",
  },
  {
    id: 4,
    name: "Ana García",
    phone: "+52 55 3333 4444",
    plate: "SPEED-01",
    lastVisit: "01 Ago 2023",
    reason: "General",
    initials: "AG",
    color:
      "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
  },
  {
    id: 5,
    name: "Pedro Sanchez",
    phone: "+52 55 5555 6666",
    plate: "OLD-88",
    lastVisit: "20 Jul 2023",
    reason: "Pintura tanque",
    initials: "PS",
    color: "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400",
  },
  {
    id: 6,
    name: "Lucía Méndez",
    phone: "+52 55 7777 8888",
    plate: "YAMA-99",
    lastVisit: "Hace 1 semana",
    reason: "Luces LED",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBG0GEnCcpC8bqThg3QmorXUh-fAcU1_oxMrFRDAwA3_SI0ccbts0HValpPpMPfa60ZvYQUHSU6wxjDAApJ5PaWB-qLxOr8oWOG3A53VBO5nOWpgf07WgdeVQmNM3sasb_dEJBhSbBzP50kKVkTXSOpsBguwtD4bxPBj37EnKXmTPpVjg1-Qp1y1Q4A9s1_SMbf_zkZ9SeBhHP9UItMJN08vwZVHeEveRxeaeVBhmvwTAq_QEb00jIurNkFpTTZHaDPS3xMYxdFZug",
  },
  {
    id: 7,
    name: "Fernando Gomez",
    phone: "+52 55 6666 5555",
    plate: "BMW-01",
    lastVisit: "30 Jun 2023",
    reason: "Mantenimiento 10k",
    initials: "FG",
    color: "bg-teal-100 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400",
  },
];

const ClientTable = () => {
  return (
    <div className="bg-white dark:bg-[#1a120b] border border-border-light dark:border-border-dark rounded-xl overflow-hidden shadow-sm flex flex-col h-full">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border-light dark:border-border-dark bg-gray-50/50 dark:bg-white/5">
              <th className="p-4 text-xs font-semibold text-text-muted dark:text-gray-400 uppercase tracking-wider w-[35%] min-w-60">
                Cliente / Teléfono
              </th>
              <th className="p-4 text-xs font-semibold text-text-muted dark:text-gray-400 uppercase tracking-wider w-[20%]">
                Placa Principal
              </th>
              <th className="p-4 text-xs font-semibold text-text-muted dark:text-gray-400 uppercase tracking-wider w-[25%] hidden sm:table-cell">
                Última Visita
              </th>
              <th className="p-4 text-xs font-semibold text-text-muted dark:text-gray-400 uppercase tracking-wider w-[20%] text-right pr-8">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light dark:divide-border-dark/50">
            {clients.map((client) => (
              <tr
                key={client.id}
                className="group hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    {client.img ? (
                      <div
                        className="bg-center bg-no-repeat bg-cover rounded-full size-10 shrink-0"
                        style={{ backgroundImage: `url('${client.img}')` }}
                      ></div>
                    ) : (
                      <div
                        className={`size-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${client.color}`}
                      >
                        {client.initials}
                      </div>
                    )}
                    <div className="flex flex-col">
                      <span className="text-text-main dark:text-white font-semibold text-sm">
                        {client.name}
                      </span>
                      <span className="text-text-muted dark:text-gray-400 text-xs font-mono mt-0.5">
                        {client.phone}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="inline-flex items-center justify-center px-2.5 py-1 rounded border border-border-light dark:border-border-dark bg-gray-100 dark:bg-[#2d241b] text-text-main dark:text-gray-300 font-mono text-xs font-bold tracking-wider shadow-sm">
                    {client.plate}
                  </div>
                </td>
                <td className="p-4 hidden sm:table-cell">
                  <div className="flex flex-col">
                    <span className="text-text-main dark:text-white text-sm">
                      {client.lastVisit}
                    </span>
                    <span className="text-text-muted text-xs">
                      {client.reason}
                    </span>
                  </div>
                </td>
                <td className="p-4 text-right pr-6">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      className="size-9 rounded-full flex items-center justify-center text-[#25D366] hover:bg-[#25D366]/10 transition-colors border border-transparent hover:border-[#25D366]/20"
                      title="Enviar WhatsApp"
                    >
                      <MessageCircle size={20} />
                    </button>
                    <button
                      className="size-9 rounded-full flex items-center justify-center text-text-muted hover:text-primary hover:bg-primary/10 transition-colors border border-transparent hover:border-primary/20"
                      title="Ver Historial"
                    >
                      <History size={20} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClientTable;
