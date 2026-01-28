import React from "react";
import { Upload, Phone, Mail, MapPin, Building } from "lucide-react";

const ConfigProfile = () => {
  return (
    <section id="perfil" className="scroll-mt-28">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-text-main dark:text-white">
          Perfil del Taller
        </h3>
        <p className="text-text-muted dark:text-gray-400 text-sm mt-1">
          Información visible en facturas y órdenes de servicio.
        </p>
      </div>

      <div className="bg-white dark:bg-[#1a120b] rounded-xl shadow-sm border border-border-light dark:border-border-dark p-6 md:p-8">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* --- AREA DE LOGO --- */}
          <div className="flex flex-col items-center gap-4 w-full md:w-auto shrink-0">
            <div className="size-32 rounded-full border-2 border-dashed border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-[#2c2016] flex items-center justify-center overflow-hidden relative group cursor-pointer transition-colors hover:border-primary">
              {/* Imagen de fondo (Placeholder) */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-50 group-hover:opacity-40 transition-opacity"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1600077106724-946750fb2d2e?q=80&w=200&auto=format&fit=crop')",
                }}
              ></div>

              {/* Icono y Texto superpuesto */}
              <div className="z-10 flex flex-col items-center text-text-muted dark:text-gray-400 group-hover:text-primary transition-colors">
                <Upload size={28} className="mb-1" />
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  Subir Logo
                </span>
              </div>
            </div>
            <p className="text-xs text-center text-text-muted dark:text-gray-500 w-32 leading-relaxed">
              Recomendado: 500x500px PNG transparente
            </p>
          </div>

          {/* --- FORMULARIO --- */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {/* Campo: Nombre del Taller */}
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-semibold text-text-main dark:text-gray-300 mb-2">
                Nombre del Taller
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                  <Building size={18} />
                </div>
                <input
                  className="w-full pl-10 h-11 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-sm text-text-main dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  type="text"
                  defaultValue="MotoTaller Xtreme Performance"
                />
              </div>
            </div>

            {/* Campo: Teléfono */}
            <div>
              <label className="block text-sm font-semibold text-text-main dark:text-gray-300 mb-2">
                Teléfono
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                  <Phone size={18} />
                </div>
                <input
                  className="w-full pl-10 h-11 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-sm text-text-main dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  type="tel"
                  defaultValue="+34 600 123 456"
                />
              </div>
            </div>

            {/* Campo: Email */}
            <div>
              <label className="block text-sm font-semibold text-text-main dark:text-gray-300 mb-2">
                Email
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                  <Mail size={18} />
                </div>
                <input
                  className="w-full pl-10 h-11 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-sm text-text-main dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  type="email"
                  defaultValue="contacto@mototallerx.com"
                />
              </div>
            </div>

            {/* Campo: Dirección */}
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-semibold text-text-main dark:text-gray-300 mb-2">
                Dirección Física
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                  <MapPin size={18} />
                </div>
                <input
                  className="w-full pl-10 h-11 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-sm text-text-main dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  type="text"
                  defaultValue="Av. de la Libertad 45, Polígono Industrial Sur"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConfigProfile;
