import React from 'react';
import { Heart, ShieldCheck, PhoneCall, Award, Users, CheckCircle2, Clock, FileCheck2 } from 'lucide-react';
import { AGENT_PROFILE } from '../data/insuranceData';

export const WhyChooseAgent: React.FC = () => {
  const pillars = [
    {
      icon: Heart,
      title: 'Cercanía y Empatía Humana',
      desc: 'Te explico las cláusulas, deducibles y coaseguros en español claro, sin tecnicismos ni palabras confusas. Entiendo las prioridades de tu familia porque también soy mamá y profesionista.',
      highlight: 'Trato 100% Personalizado',
      color: 'bg-red-50 text-red-600 border-red-200',
    },
    {
      icon: ShieldCheck,
      title: 'Asesoría Imparcial e Independiente',
      desc: 'No trabajo exclusivamente para una sola aseguradora. Comparo de manera transparente entre GNP, AXA, MetLife, Seguros Monterrey y Plan Seguro para encontrar el mejor precio para ti.',
      highlight: 'Comparativa Multi-aseguradora',
      color: 'bg-blue-50 text-blue-900 border-blue-200',
    },
    {
      icon: PhoneCall,
      title: 'Acompañamiento Directo en Siniestros',
      desc: 'En un momento difícil (ingreso a quirófano o solicitud de reembolso), hablas directo a mi teléfono celular. Yo realizo la gestión con el área médica de la aseguradora por ti.',
      highlight: 'Soporte Directo 24/7',
      color: 'bg-amber-50 text-amber-900 border-amber-200',
    },
    {
      icon: Award,
      title: 'Cédula Oficial y Cero Letras Chiquitas',
      desc: 'Acreditada legalmente ante la CNSF. Revisamos detenidamente coberturas, periodos de espera y exclusiones para que nunca tengas sorpresas al momento de usar tu póliza.',
      highlight: 'Garantía de Legitimidad',
      color: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    },
  ];

  return (
    <section id="filosofia" className="py-16 md:py-24 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-900 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider border border-blue-200 inline-block mb-3">
            Filosofía de Servicio
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            ¿Por Qué Elegir una Asesoría Personalizada?
          </h2>
          <p className="mt-3 text-slate-600 text-base leading-relaxed">
            Contratar un seguro de salud no debe ser un trámite frío o confuso. Descubre la diferencia de contar con una especialista que vela por tu tranquilidad.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold mb-4 border ${pillar.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    {pillar.highlight}
                  </span>

                  <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {pillar.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Sin costo adicional en tu prima</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bio Quote Card */}
        <div className="mt-16 bg-slate-900 text-white rounded-3xl p-8 md:p-10 border-2 border-slate-800 shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-2 border-amber-400 flex-shrink-0 shadow-lg">
            <img
              src={AGENT_PROFILE.avatarUrl}
              alt={AGENT_PROFILE.fullName}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="space-y-3 text-center md:text-left">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block">
              Mensaje de tu Agente
            </span>
            <blockquote className="text-sm md:text-base italic text-slate-200 font-serif leading-relaxed">
              "Mi mayor satisfacción es ver a una familia concentrada únicamente en la recuperación de su ser querido, sabiendo que la parte financiera y administrativa está 100% resuelta por profesionales."
            </blockquote>
            <div>
              <p className="font-extrabold text-white text-base">{AGENT_PROFILE.fullName}</p>
              <p className="text-xs text-slate-400">Cédula Profesional CNSF C1948205</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
