import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Search, Video, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS, AGENT_PROFILE } from '../data/insuranceData';

interface FaqSectionProps {
  onScheduleCall: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onScheduleCall }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('TODAS');

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'TODAS' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="faq" className="py-16 md:py-24 bg-white text-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-blue-900 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider border border-blue-200 inline-block mb-3">
            Resuelve Tus Dudas
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Preguntas Frecuentes sobre Seguros de Salud
          </h2>
          <p className="mt-3 text-slate-600 text-base leading-relaxed">
            Respuestas transparentes a las dudas más comunes sobre deducibles, coaseguros, validez de cédula e impuestos.
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-8 space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar pregunta o concepto (ej. deducible, maternidad, SAT, cédula)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-800"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'TODAS', label: 'Todas las Preguntas' },
              { id: 'MAYORES', label: 'Gastos Médicos Mayores' },
              { id: 'MENORES', label: 'Gastos Médicos Menores' },
              { id: 'CEDULA', label: 'Cédula & Legitimidad' },
              { id: 'DEDUCIBLES', label: 'Deducible & Coaseguro' },
              { id: 'IMPUESTOS', label: 'Deducción SAT' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-blue-900 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-blue-900 text-sm sm:text-base"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-blue-800 flex-shrink-0" />
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-red-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-200/60 bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-10 bg-slate-50 rounded-2xl border border-slate-200">
              <p className="text-slate-500 text-sm">No encontramos respuestas para esa búsqueda.</p>
              <button
                onClick={onScheduleCall}
                className="mt-3 text-xs font-bold text-red-600 underline"
              >
                Pregúntale directamente a la Lic. Sofía en una videollamada
              </button>
            </div>
          )}
        </div>

        {/* Still Have Questions Box */}
        <div className="mt-12 bg-slate-900 text-white rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border border-slate-800 shadow-xl">
          <div>
            <h4 className="text-lg font-bold text-white">¿Tienes alguna pregunta específica sobre tu familia?</h4>
            <p className="text-xs text-slate-300 mt-1">
              Agenda 15 minutos de videollamada sin costo para revisar tu caso particular.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onScheduleCall}
              className="w-full sm:w-auto px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 border border-red-500"
            >
              <Video className="w-4 h-4 text-white" />
              <span>Agendar Sesión Informativa</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
