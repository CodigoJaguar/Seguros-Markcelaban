import React from 'react';
import { PhoneCall, AlertTriangle, ShieldCheck, Clock, Hospital } from 'lucide-react';
import { AGENT_PROFILE } from '../data/insuranceData';

export const EmergencyNotice: React.FC = () => {
  return (
    <section className="bg-red-700 text-white py-8 border-t-4 border-red-900 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          
          <div className="flex items-start gap-4 text-center lg:text-left">
            <div className="p-3 bg-red-900/80 rounded-2xl text-amber-300 flex-shrink-0 mx-auto lg:mx-0 border border-red-500">
              <AlertTriangle className="w-8 h-8 animate-bounce" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-red-100 uppercase tracking-widest bg-red-900/60 px-2.5 py-0.5 rounded border border-red-500 mb-1">
                <Clock className="w-3.5 h-3.5 text-amber-300" />
                Línea Prioritaria 24/7 para Asegurados
              </div>
              <h3 className="text-xl md:text-2xl font-black text-white">
                ¿Tienes una Urgencia Médica u Hospitalización en Curso?
              </h3>
              <p className="text-xs md:text-sm text-red-100 mt-1 max-w-2xl leading-relaxed">
                Si eres asegurado con la Lic. Yolanda Bañuelos y requieres reporte de ingreso a hospital o carta pase inmediata, comunícate directamente por teléfono o WhatsApp.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <a
              href={`https://wa.me/${AGENT_PROFILE.whatsappNumber}?text=URGENCIA%20MEDICA:%20Requiero%20apoyo%20para%20ingreso%20hospitalario.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 bg-slate-950 hover:bg-slate-900 text-amber-400 font-extrabold text-xs rounded-xl shadow-lg border border-amber-500 flex items-center justify-center gap-2 transition-transform transform hover:scale-105"
            >
              <PhoneCall className="w-4 h-4 text-amber-400" />
              <span>Reportar Urgencia Hospitalaria</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
