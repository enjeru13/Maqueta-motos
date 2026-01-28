import React, { useState } from "react";
import { MessageCircle } from "lucide-react";

const ConfigWhatsapp = () => {
  const [enabled, setEnabled] = useState(true);

  return (
    <section
      id="whatsapp"
      className="scroll-mt-28 pt-8 border-t border-gray-200 dark:border-gray-800"
    >
      <div className="mb-6">
        <h3 className="text-xl font-bold text-text-main dark:text-white">
          Configuración de WhatsApp
        </h3>
        <p className="text-text-muted dark:text-gray-400 text-sm mt-1">
          Automatización de mensajes a clientes.
        </p>
      </div>

      <div className="bg-white dark:bg-[#1a120b] rounded-xl shadow-sm border border-border-light dark:border-border-dark p-6 space-y-8">
        {/* Toggle Header */}
        <div className="flex items-center justify-between pb-6 border-b border-gray-100 dark:border-border-dark">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-[#25D366]/10 text-[#25D366] rounded-xl">
              <MessageCircle size={28} />
            </div>
            <div>
              <h4 className="font-bold text-base text-text-main dark:text-white">
                Mensajería Automática
              </h4>
              <p className="text-xs text-text-muted">
                Enviar mensajes al cambiar estado de orden.
              </p>
            </div>
          </div>

          <button
            onClick={() => setEnabled(!enabled)}
            className={`w-14 h-8 flex items-center rounded-full p-1 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366] ${enabled ? "bg-[#25D366]" : "bg-gray-200 dark:bg-gray-700"}`}
          >
            <div
              className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 ${enabled ? "translate-x-6" : ""}`}
            ></div>
          </button>
        </div>

        {/* Templates */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-opacity duration-300 ${enabled ? "opacity-100" : "opacity-50 pointer-events-none"}`}
        >
          <div>
            <label className="block text-sm font-semibold text-text-main dark:text-gray-300 mb-2">
              Mensaje: Moto Lista
            </label>
            <textarea
              className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-[#2c2016]/50 text-sm focus:ring-2 focus:ring-[#25D366]/20 focus:border-[#25D366] resize-none text-text-main dark:text-white p-3"
              rows="4"
              defaultValue="Hola {Cliente}, tu moto {Moto} ya está lista para ser retirada en MotoTaller X. El total es {Total}. Te esperamos!"
            ></textarea>
            <p className="mt-2 text-xs text-text-muted bg-gray-100 dark:bg-white/5 inline-block px-2 py-1 rounded">
              Variables disponibles: {"{Cliente}"}, {"{Moto}"}, {"{Total}"}
            </p>
          </div>
          <div>
            <label className="block text-sm font-semibold text-text-main dark:text-gray-300 mb-2">
              Mensaje: Presupuesto
            </label>
            <textarea
              className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-[#2c2016]/50 text-sm focus:ring-2 focus:ring-[#25D366]/20 focus:border-[#25D366] resize-none text-text-main dark:text-white p-3"
              rows="4"
              defaultValue="Hola {Cliente}, hemos comenzado a trabajar en tu moto {Moto}. Te avisaremos cuando esté lista. Gracias por confiar en nosotros."
            ></textarea>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConfigWhatsapp;
