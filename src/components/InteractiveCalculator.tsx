import React, { useState } from 'react';
import { Calculator, Users, Stethoscope, Video, ArrowRight, ShieldCheck, Sparkles, Building2, CheckCircle2 } from 'lucide-react';
import { QuoteInputs } from '../types';

interface InteractiveCalculatorProps {
  onScheduleCallWithQuote: (quoteSummary: string) => void;
}

export const InteractiveCalculator: React.FC<InteractiveCalculatorProps> = ({ onScheduleCallWithQuote }) => {
  const [inputs, setInputs] = useState<QuoteInputs>({
    coverageType: 'INTEGRAL',
    members: 'FAMILIAR',
    ageGroup: '30-45',
    hospitalLevel: 'INTERMEDIO',
    includeMaternity: true,
    budgetMXN: 2500,
  });

  // Dynamic estimate calculation logic based on selected parameters
  const calculateEstimate = () => {
    let baseRate = 1200;

    // Members multiplier
    if (inputs.members === 'INDIVIDUAL') baseRate *= 1.0;
    if (inputs.members === 'PAREJA') baseRate *= 1.8;
    if (inputs.members === 'FAMILIAR') baseRate *= 2.6;
    if (inputs.members === 'PYME') baseRate *= 4.2;

    // Age multiplier
    if (inputs.ageGroup === '18-29') baseRate *= 0.85;
    if (inputs.ageGroup === '30-45') baseRate *= 1.1;
    if (inputs.ageGroup === '46-60') baseRate *= 1.65;
    if (inputs.ageGroup === '61+') baseRate *= 2.4;

    // Hospital level
    if (inputs.hospitalLevel === 'BASICO') baseRate *= 0.85;
    if (inputs.hospitalLevel === 'INTERMEDIO') baseRate *= 1.0;
    if (inputs.hospitalLevel === 'AAA_VIP') baseRate *= 1.4;

    // Maternity
    if (inputs.includeMaternity) baseRate += 350;

    // Coverage Type
    if (inputs.coverageType === 'MAYORES') baseRate *= 0.8;
    if (inputs.coverageType === 'MENORES') baseRate *= 0.45;

    const minEst = Math.round(baseRate * 0.9);
    const maxEst = Math.round(baseRate * 1.15);

    // Recommended deductible based on budget
    let recommendedDeductible = '$25,000 MXN';
    if (baseRate > 4000) recommendedDeductible = '$35,000 MXN';
    if (baseRate < 1500) recommendedDeductible = '$18,000 MXN';

    return {
      minEst,
      maxEst,
      recommendedDeductible,
      coaseguro: '10% (Topado a $45,000 MXN máx)',
      hospitalExamples:
        inputs.hospitalLevel === 'AAA_VIP'
          ? 'Hospital Ángeles, ABC Santa Fe, TecSalud, Real San José'
          : inputs.hospitalLevel === 'INTERMEDIO'
          ? 'Hospital Español, Médica Sur, San José, San Javier'
          : 'Red Hospitalaria Nivel Confort y Clínica Dalinde',
    };
  };

  const estimate = calculateEstimate();

  const handleBookingTrigger = () => {
    const summary = `Cotización preliminar: Cobertura ${inputs.coverageType} para ${inputs.members} (Edad ${inputs.ageGroup}), Nivel Hospitalario ${inputs.hospitalLevel}. Estimado ~$${estimate.minEst} - $${estimate.maxEst} MXN/mes.`;
    onScheduleCallWithQuote(summary);
  };

  return (
    <section id="simulador" className="py-16 md:py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-amber-300 text-xs font-bold border border-slate-700 uppercase tracking-wider mb-3">
            <Calculator className="w-4 h-4 text-amber-400" />
            Simulador Interactivo de Cobertura
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Calcula tu Inversión Estimada en Salud
          </h2>
          <p className="mt-3 text-slate-300 text-base leading-relaxed">
            Ajusta los parámetros de tu familia para proyectar un rango de costo mensual y la estructura óptima de deducible.
          </p>
        </div>

        {/* Main Grid: Controls Left, Estimate Result Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-slate-800/80 rounded-3xl p-6 md:p-8 border border-slate-700 space-y-6 shadow-2xl">
            
            {/* 1. Tipo de Protección */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                1. Tipo de Cobertura Deseada
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'MAYORES', label: 'Sólo Mayores' },
                  { id: 'MENORES', label: 'Sólo Menores' },
                  { id: 'INTEGRAL', label: 'Plan Integral 360°' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setInputs({ ...inputs, coverageType: item.id as any })}
                    className={`p-3 text-xs font-bold rounded-xl border transition-all text-center ${
                      inputs.coverageType === item.id
                        ? 'bg-blue-600 text-white border-blue-400 shadow-md'
                        : 'bg-slate-900/60 text-slate-300 border-slate-700 hover:bg-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Integrantes */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                2. Integrantes a Proteger
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'INDIVIDUAL', label: 'Individual' },
                  { id: 'PAREJA', label: 'Pareja' },
                  { id: 'FAMILIAR', label: 'Familiar' },
                  { id: 'PYME', label: 'Colectivo / Pyme' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setInputs({ ...inputs, members: item.id as any })}
                    className={`p-2.5 text-xs font-bold rounded-xl border transition-all text-center ${
                      inputs.members === item.id
                        ? 'bg-blue-600 text-white border-blue-400 shadow-md'
                        : 'bg-slate-900/60 text-slate-300 border-slate-700 hover:bg-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Rango de Edad Titular */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                3. Rango de Edad del Titular
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['18-29', '30-45', '46-60', '61+'].map((age) => (
                  <button
                    key={age}
                    onClick={() => setInputs({ ...inputs, ageGroup: age as any })}
                    className={`p-2.5 text-xs font-bold rounded-xl border transition-all text-center ${
                      inputs.ageGroup === age
                        ? 'bg-blue-600 text-white border-blue-400 shadow-md'
                        : 'bg-slate-900/60 text-slate-300 border-slate-700 hover:bg-slate-700'
                    }`}
                  >
                    {age} años
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Nivel Hospitalario */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                4. Nivel Hospitalario Preferido
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'BASICO', label: 'Básico (Confort)' },
                  { id: 'INTERMEDIO', label: 'Intermedio (Ejecutivo)' },
                  { id: 'AAA_VIP', label: 'VIP / AAA (Alta Gama)' },
                ].map((hosp) => (
                  <button
                    key={hosp.id}
                    onClick={() => setInputs({ ...inputs, hospitalLevel: hosp.id as any })}
                    className={`p-3 text-xs font-bold rounded-xl border transition-all text-center ${
                      inputs.hospitalLevel === hosp.id
                        ? 'bg-blue-600 text-white border-blue-400 shadow-md'
                        : 'bg-slate-900/60 text-slate-300 border-slate-700 hover:bg-slate-700'
                    }`}
                  >
                    {hosp.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Extras Checkboxes */}
            <div className="pt-2 border-t border-slate-700/80">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inputs.includeMaternity}
                  onChange={(e) => setInputs({ ...inputs, includeMaternity: e.target.checked })}
                  className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 bg-slate-900 border-slate-700"
                />
                <span className="text-xs font-semibold text-slate-200">
                  Incluir Cobertura de Maternidad y Apoyo para el Nacimiento
                </span>
              </label>
            </div>

          </div>

          {/* Result Projection Card Column */}
          <div className="lg:col-span-5 bg-slate-950 rounded-3xl p-6 md:p-8 border-2 border-blue-500/40 shadow-2xl space-y-6 relative">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 text-xs font-bold border border-emerald-800">
              <Sparkles className="w-3 h-3" />
              Proyección en Tiempo Real
            </div>

            <div>
              <span className="text-xs text-slate-400 block font-medium">Inversión Estimada Mensual:</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl md:text-4xl font-black text-white">
                  ${estimate.minEst.toLocaleString()} - ${estimate.maxEst.toLocaleString()}
                </span>
                <span className="text-xs font-bold text-slate-400">MXN / mes</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                *Proyección basada en cotizaciones promedio multiaseguradora.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-800 text-xs">
              <div className="flex items-center justify-between bg-slate-900 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400">Deducible Recomendado:</span>
                <span className="font-bold text-amber-300">{estimate.recommendedDeductible}</span>
              </div>

              <div className="flex items-center justify-between bg-slate-900 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400">Coaseguro Estándar:</span>
                <span className="font-bold text-slate-200">{estimate.coaseguro}</span>
              </div>

              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-400 block">Ejemplos de Red Hospitalaria:</span>
                <span className="font-semibold text-blue-200 block leading-snug">
                  {estimate.hospitalExamples}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleBookingTrigger}
                className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 border border-red-500"
              >
                <Video className="w-4 h-4 text-white" />
                <span>Recibir propuesta exacta en Videollamada</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] text-center text-slate-500 italic">
              En la videollamada ajustaremos el deducible exacto para llegar a tu cifra ideal.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
