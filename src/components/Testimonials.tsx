import React from 'react';
import { Star, Quote, CheckCircle2, ShieldCheck, HeartHandshake } from 'lucide-react';
import { TESTIMONIALS } from '../data/insuranceData';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonios" className="py-16 md:py-24 bg-slate-50 text-slate-900 border-t border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-300 inline-block mb-3">
            Casos de Éxito y Respaldo Real
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Familias que Confían en Nuestra Asesoría
          </h2>
          <p className="mt-3 text-slate-600 text-base leading-relaxed">
            Historias reales de clientes acompañados durante nacimientos, cirugías de emergencia y reestructuraciones de pólizas.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative"
            >
              <div>
                {/* Rating stars */}
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                  <span className="text-xs font-bold text-slate-600 ml-2">5.0 / 5.0</span>
                </div>

                <Quote className="w-8 h-8 text-blue-100 mb-2" />

                <blockquote className="text-xs md:text-sm text-slate-700 leading-relaxed font-normal mb-6">
                  "{t.quote}"
                </blockquote>
              </div>

              <div>
                {/* Claim Story Highlight Box */}
                <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-[11px] font-semibold text-blue-900 mb-4 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-700 flex-shrink-0" />
                  <span>{t.claimStory}</span>
                </div>

                {/* Client Avatar & Details */}
                <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                  <img
                    src={t.image}
                    alt={t.clientName}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-slate-300"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{t.clientName}</h4>
                    <span className="text-[11px] text-slate-500 block">{t.location} • {t.type}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Additional Stats */}
        <div className="mt-16 bg-slate-900 text-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-around gap-6 text-center">
          <div>
            <span className="text-3xl font-black text-amber-400 block">$12M+ MXN</span>
            <span className="text-xs text-slate-300">En siniestros y reembolsos pagados con éxito</span>
          </div>
          <div className="hidden md:block w-px h-12 bg-slate-800" />
          <div>
            <span className="text-3xl font-black text-emerald-400 block">100%</span>
            <span className="text-xs text-slate-300">Claridad en contratos y condiciones de póliza</span>
          </div>
          <div className="hidden md:block w-px h-12 bg-slate-800" />
          <div>
            <span className="text-3xl font-black text-blue-400 block">0 Pesos</span>
            <span className="text-xs text-slate-300">Costo de asesoría y cotizaciones</span>
          </div>
        </div>

      </div>
    </section>
  );
};
