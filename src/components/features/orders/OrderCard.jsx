import React from "react";
import {
  GripVertical,
  User,
  AlertTriangle,
  Phone,
  Check,
  Banknote,
} from "lucide-react";

const OrderCard = ({ order }) => {
  return (
    <div
      className={`
      bg-white dark:bg-background-dark p-4 rounded-lg shadow-sm border border-border-light dark:border-border-dark cursor-grab hover:shadow-md hover:border-primary/30 transition-all group relative select-none
      ${order.urgent ? "border-l-4 border-l-red-500" : ""}
      ${order.opacity ? "opacity-70" : ""}
    `}
    >
      {/* Badge de "Listo" (Solo si status es 'completed') */}
      {order.status === "completed" && (
        <div className="absolute -right-1 -top-1 size-4 bg-green-500 rounded-full flex items-center justify-center text-white shadow-sm z-10">
          <Check size={10} strokeWidth={4} />
        </div>
      )}

      {/* Header de la Card */}
      <div className="flex justify-between items-start mb-2">
        <span className="text-xs font-mono text-text-muted dark:text-[#cc9c69]">
          {order.id}
        </span>

        {/* Tags Especiales (Urgente / Espera) */}
        {order.urgent && (
          <span className="bg-red-100 text-red-600 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wide">
            Urgente
          </span>
        )}
        {order.waiting && (
          <span className="bg-red-100 text-red-600 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wide flex items-center gap-1">
            <AlertTriangle size={10} /> Espera
          </span>
        )}

        {/* Drag Handle (Solo visible en hover) */}
        {!order.urgent && !order.waiting && (
          <GripVertical
            size={18}
            className="text-gray-300 group-hover:text-primary transition-colors"
          />
        )}
      </div>

      <h4 className="font-bold text-text-main dark:text-white text-sm mb-0.5">
        {order.bike}
      </h4>

      <div className="flex items-center gap-1.5 mb-3">
        <span className="bg-gray-100 dark:bg-border-dark text-[#5c4533] dark:text-[#a08b7a] text-[10px] font-bold px-1.5 py-0.5 rounded border border-gray-200 dark:border-gray-700">
          {order.plate}
        </span>
        <span className="text-xs text-gray-500">• {order.owner}</span>
      </div>

      {/* Alertas de contenido (Ej: Falta repuesto) */}
      {order.alert && (
        <div className="p-2 bg-yellow-50 dark:bg-yellow-900/10 rounded border border-yellow-100 dark:border-yellow-900/30 mb-2">
          <p className="text-[10px] text-yellow-700 dark:text-yellow-500 flex items-start gap-1">
            <AlertTriangle size={12} className="mt-0.5" />
            {order.alert}
          </p>
        </div>
      )}

      {/* Barra de Progreso */}
      {order.progress !== undefined && (
        <div className="mb-2">
          <div className="flex items-center justify-between text-[10px] text-gray-500 mb-1">
            <span>{order.progressLabel || "Progreso"}</span>
            <span>{order.progress}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5 dark:bg-gray-700">
            <div
              className={`h-1.5 rounded-full ${order.status === "diagnose" ? "bg-blue-500" : "bg-primary"}`}
              style={{ width: `${order.progress}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Tags de estado (Ej: Avisado) */}
      {order.tags && (
        <div className="flex items-center gap-2 mb-2">
          {order.tags.map((tag, idx) => (
            <span
              key={idx}
              className="bg-green-50 text-green-700 border border-green-100 text-[9px] px-2 py-0.5 rounded-full flex items-center gap-1"
            >
              {tag === "Avisado" && <Phone size={10} />}
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer de la Card (Técnico y Precio) */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-border-dark">
        <div className="flex items-center gap-2">
          {order.technicianImg ? (
            <div
              className="size-6 rounded-full bg-gray-200 border border-white dark:border-gray-700 bg-center bg-cover"
              style={{ backgroundImage: `url('${order.technicianImg}')` }}
            ></div>
          ) : order.technicianInitials ? (
            <div className="size-6 rounded-full bg-blue-100 text-blue-600 border border-white dark:border-gray-700 flex items-center justify-center text-[10px] font-bold">
              {order.technicianInitials}
            </div>
          ) : (
            <div className="size-6 rounded-full bg-gray-200 border border-white dark:border-gray-700 flex items-center justify-center">
              <User size={12} className="text-gray-400" />
            </div>
          )}
          <span className="text-[10px] text-gray-500 italic">
            {order.technicianName || "Sin asignar"}
          </span>
        </div>
        <span className="text-xs font-bold text-text-main dark:text-white">
          {order.price ? `$${order.price}` : "--"}
        </span>
      </div>

      {/* Botón de Acción (Solo para completados) */}
      {order.status === "completed" && (
        <button className="w-full mt-3 bg-green-600 hover:bg-green-700 text-white text-xs font-medium py-1.5 rounded transition-colors flex items-center justify-center gap-1">
          <Banknote size={14} /> Registrar Pago
        </button>
      )}
    </div>
  );
};

export default OrderCard;
