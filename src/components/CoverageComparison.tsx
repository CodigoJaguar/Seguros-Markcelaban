import React, { useState } from 'react';
import { ShieldPlus, Stethoscope, HeartPulse, Check, ArrowRight, Video, Sparkles, Building, AlertCircle } from 'lucide-react';
import { INSURANCE_OPTIONS, PARTNER_INSURERS } from '../data/insuranceData';

interface CoverageComparisonProps {
  onScheduleCall: (selectedPlanId?: string) => void;
}

export const CoverageComparison: React.FC<CoverageComparisonProps> = ({ onScheduleCall }) => {
  const [activeTab, setActiveTab] = useState<'MAYORES' | 'MENORES' | 'INTEGRAL'>('MAYORES');

  const selectedPlan = INSURANCE_OPTIONS.find((opt) => opt.category === activeTab) || INSURANCE_OPTIONS[0];

  return (
    <section id="coberturas" className="py-16 md:py-24 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-red-600 bg-red-50 px-3 py-1 rounded-full uppercase tracking-wider border border-red-200 inline-block mb-3">
            Opciones de Protección a tu Medida
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            ¿Gastos Médicos Mayores, Menores o Ambos?
          </h2>
          <p className="mt-3 text-slate-600 text-base leading-relaxed">
            Comprende la diferencia clave de cada nivel de protección y elige el esquema que mejor se adapte a tu estilo de vida y etapa familiar.
          </p>
        </div>

        {/* Tab Switcher Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mb-10">
          <button
            onClick={() => setActiveTab('MAYORES')}
            className={`w-full sm:w-auto px-6 py-3.5 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2.5 border ${
              activeTab === 'MAYORES'
                ? 'bg-slate-900 text-white border-slate-900 shadow-xl'
                : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
            }`}
          >
            <ShieldPlus className={`w-5 h-5 ${activeTab === 'MAYORES' ? 'text-amber-400' : 'text-slate-500'}`} />
            <span>Gastos Médicos Mayores</span>
          </button>

          <button
            onClick={() => setActiveTab('MENORES')}
            className={`w-full sm:w-auto px-6 py-3.5 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2.5 border ${
              activeTab === 'MENORES'
                ? 'bg-slate-900 text-white border-slate-900 shadow-xl'
                : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
            }`}
          >
            <Stethoscope className={`w-5 h-5 ${activeTab === 'MENORES' ? 'text-emerald-400' : 'text-slate-500'}`} />
            <span>Gastos Médicos Menores</span>
          </button>

          <button
            onClick={() => setActiveTab('INTEGRAL')}
            className={`w-full sm:w-auto px-6 py-3.5 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2.5 border ${
              activeTab === 'INTEGRAL'
                ? 'bg-red-600 text-white border-red-600 shadow-xl shadow-red-900/20'
                : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
            }`}
          >
            <HeartPulse className={`w-5 h-5 ${activeTab === 'INTEGRAL' ? 'text-white' : 'text-red-500'}`} />
            <span>Plan Integral 360°</span>
            <span className="text-[10px] bg-white text-red-600 font-black px-2 py-0.5 rounded-full uppercase">
              Recomendado
            </span>
          </button>
        </div>

        {/* Selected Plan Detail Display Card */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-10 shadow-2xl border-2 border-slate-800 relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
            
            {/* Left Column: Title, badge, and description */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-amber-300 text-xs font-bold border border-slate-700">
                <Sparkles className="w-4 h-4 text-amber-400" />
                {selectedPlan.badge}
              </div>

              <h3 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                {selectedPlan.title}
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed">
                {selectedPlan.shortDesc}
              </p>

              <div className="bg-slate-800/90 rounded-2xl p-4 border border-slate-700/80 space-y-1">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Ideal Para:</span>
                <p className="text-xs font-medium text-slate-200">{selectedPlan.idealFor}</p>
              </div>

              <div className="pt-2">
                <span className="text-xs text-slate-400 block">Inversión promedio sugerida:</span>
                <span className="text-xl font-extrabold text-emerald-400">{selectedPlan.averageMonthlyMXN}</span>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  onClick={() => onScheduleCall(selectedPlan.id)}
                  className="w-full sm:w-auto px-7 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 border border-red-500"
                >
                  <Video className="w-4 h-4 text-white" />
                  <span>Cotizar {selectedPlan.category} en Videollamada</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Key Benefits List */}
            <div className="lg:col-span-7 bg-slate-800/60 rounded-2xl p-6 border border-slate-700/80">
              <h4 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <Check className="w-5 h-5 text-emerald-400" />
                Coberturas y Beneficios Incluidos:
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedPlan.keyBenefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
                    <div className="p-1 rounded-full bg-emerald-950 text-emerald-400 mt-0.5 flex-shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs text-slate-200 leading-snug font-medium">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              {/* Special Note */}
              <div className="mt-6 pt-4 border-t border-slate-700/80 flex items-start gap-3 text-xs text-slate-300">
                <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <p>
                  <strong>Nota del Agente:</strong> Las condiciones exactas de deducible, coaseguro y red médica varían según tu edad y ciudad. En nuestra videollamada compararemos las opciones de <strong>GNP, AXA, MetLife, Seguros Monterrey y Plan Seguro</strong>.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Multi-Insurer Partner Logos Bar */}
        <div className="mt-16 text-center">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">
            Trabajamos con las principales aseguradoras reguladas en México:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6">
            {PARTNER_INSURERS.map((insurer, idx) => (
              <div
                key={idx}
                className="px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-slate-800 font-extrabold text-xs flex items-center gap-2 shadow-sm hover:border-slate-400 transition-colors"
              >
                <span className={`w-2.5 h-2.5 rounded-full ${insurer.color}`} />
                <span>{insurer.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
