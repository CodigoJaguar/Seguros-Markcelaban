import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Video, User, Mail, Phone, Users, CheckCircle2, MessageCircle, Send, ShieldCheck, Sparkles } from 'lucide-react';
import { BookingFormData } from '../types';
import { AGENT_PROFILE, TIME_SLOTS } from '../data/insuranceData';

interface BookingSectionProps {
  initialNotes?: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ initialNotes = '' }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // Generate next 7 days for the interactive calendar
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 7; i++) {
      const nextDate = new Date(today);
      nextDate.setDate(today.getDate() + i);
      // Skip Sundays if needed or include all
      if (nextDate.getDay() !== 0) {
        dates.push({
          fullDate: nextDate.toISOString().split('T')[0],
          dayName: nextDate.toLocaleDateString('es-MX', { weekday: 'short' }),
          dayNum: nextDate.getDate(),
          monthName: nextDate.toLocaleDateString('es-MX', { month: 'short' }),
        });
      }
    }
    return dates;
  };

  const availableDates = getAvailableDates();

  const [formData, setFormData] = useState<BookingFormData>({
    serviceType: 'Gastos Médicos Mayores y Menores (Asesoría General)',
    date: availableDates[0]?.fullDate || '',
    timeSlot: TIME_SLOTS[1],
    fullName: '',
    email: '',
    phone: '',
    familyMembersCount: 1,
    currentInsurance: 'Ninguna (Primera Contratación)',
    notes: initialNotes,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert('Por favor completa tu nombre, correo y teléfono.');
      return;
    }
    setIsSubmitted(true);
  };

  const handleWhatsAppNotify = () => {
    const text = `Hola Lic. Sofía, acabo de agendar una videollamada informativa:\n\n*Nombre:* ${formData.fullName}\n*Asunto:* ${formData.serviceType}\n*Fecha:* ${formData.date} a las ${formData.timeSlot}\n*Tel:* ${formData.phone}\n*Email:* ${formData.email}`;
    window.open(`https://wa.me/${AGENT_PROFILE.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="agendar" className="py-16 md:py-24 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950 text-red-300 text-xs font-bold border border-red-800 uppercase tracking-wider mb-3">
            <Video className="w-4 h-4 text-red-400" />
            Asesoría 100% Gratuita y Sin Compromiso
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Agenda Tu Videollamada Informativa Personalizada
          </h2>
          <p className="mt-3 text-slate-300 text-base leading-relaxed">
            Elige el día y la hora que mejor se adapte a tu agenda. Nos conectaremos por Google Meet o Zoom para resolver todas tus dudas en vivo.
          </p>
        </div>

        {/* Card Form Container */}
        <div className="max-w-4xl mx-auto bg-slate-900 rounded-3xl border-2 border-slate-800 p-6 md:p-10 shadow-2xl relative">
          
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Stepper Progress Indicator */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-6">
                {[
                  { step: 1, label: '1. Asunto de Interés' },
                  { step: 2, label: '2. Día y Hora' },
                  { step: 3, label: '3. Tus Datos' },
                ].map((s) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setCurrentStep(s.step)}
                    className={`flex items-center gap-2 text-xs font-bold transition-colors ${
                      currentStep === s.step
                        ? 'text-red-400 border-b-2 border-red-500 pb-1'
                        : currentStep > s.step
                        ? 'text-emerald-400'
                        : 'text-slate-500'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] ${
                      currentStep === s.step ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {s.step}
                    </span>
                    <span className="hidden sm:inline">{s.label}</span>
                  </button>
                ))}
              </div>

              {/* STEP 1: Topic Selection */}
              {currentStep === 1 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    ¿En qué tipo de protección o servicio deseas enfocarte?
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      {
                        title: 'Gastos Médicos Mayores (GMM)',
                        desc: 'Protección hospitalaria, cirugías, tratamientos oncológicos y eventos graves.',
                      },
                      {
                        title: 'Gastos Médicos Menores y Prevención',
                        desc: 'Consultas de rutina, especialistas, pediatría, laboratorios y medicamentos.',
                      },
                      {
                        title: 'Plan Integral 360° (Mayores + Menores)',
                        desc: 'La cobertura más completa desde la consulta cotidiana hasta el hospital.',
                      },
                      {
                        title: 'Revisión y Mejora de Póliza Actual',
                        desc: 'Analizamos si estás pagando de más o si tu deducible es inadecuado.',
                      },
                    ].map((topic, idx) => (
                      <div
                        key={idx}
                        onClick={() => setFormData({ ...formData, serviceType: topic.title })}
                        className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                          formData.serviceType === topic.title
                            ? 'bg-blue-950/80 border-blue-500 text-white shadow-lg'
                            : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-bold text-sm text-white">{topic.title}</h4>
                          {formData.serviceType === topic.title && (
                            <CheckCircle2 className="w-5 h-5 text-blue-400" />
                          )}
                        </div>
                        <p className="text-xs text-slate-400">{topic.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
                    >
                      Siguiente: Elegir Día y Hora →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Date & Time Picker */}
              {currentStep === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
                      <CalendarIcon className="w-5 h-5 text-red-400" />
                      Selecciona la fecha disponible:
                    </h3>

                    {/* Date Horizontal Picker */}
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {availableDates.map((d) => (
                        <button
                          key={d.fullDate}
                          type="button"
                          onClick={() => setFormData({ ...formData, date: d.fullDate })}
                          className={`p-3 rounded-2xl border text-center transition-all ${
                            formData.date === d.fullDate
                              ? 'bg-red-600 border-red-500 text-white shadow-lg scale-105'
                              : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <span className="text-[11px] font-bold uppercase block text-slate-300">{d.dayName}</span>
                          <span className="text-lg font-black block my-0.5">{d.dayNum}</span>
                          <span className="text-[10px] font-medium block uppercase text-slate-400">{d.monthName}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-amber-400" />
                      Selecciona el horario disponible (Hora Centro de México):
                    </h3>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setFormData({ ...formData, timeSlot: slot })}
                          className={`p-3 text-xs font-bold rounded-xl border text-center transition-all ${
                            formData.timeSlot === slot
                              ? 'bg-blue-600 border-blue-400 text-white shadow-md'
                              : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl"
                    >
                      ← Volver
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md"
                    >
                      Siguiente: Datos de Contacto →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Contact Info Form */}
              {currentStep === 3 && (
                <div className="space-y-5 animate-fade-in">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <User className="w-5 h-5 text-emerald-400" />
                    Completa tus datos de contacto para enviarte la invitación:
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Nombre Completo *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ej. María Fernanda López"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Correo Electrónico *</label>
                      <input
                        type="email"
                        required
                        placeholder="tu.email@ejemplo.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">WhatsApp / Teléfono *</label>
                      <input
                        type="tel"
                        required
                        placeholder="Ej. 55 1234 5678"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Integrantes en Familia</label>
                      <select
                        value={formData.familyMembersCount}
                        onChange={(e) => setFormData({ ...formData, familyMembersCount: Number(e.target.value) })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-red-500"
                      >
                        <option value={1}>Sólo para mí (1 persona)</option>
                        <option value={2}>Pareja (2 personas)</option>
                        <option value={3}>Familia de 3 personas</option>
                        <option value={4}>Familia de 4 personas</option>
                        <option value={5}>Familia de 5+ personas</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Notas o Dudas Particulares</label>
                    <textarea
                      rows={2}
                      placeholder="Ej. Tengo interés en cubrir maternidad el próximo año o saber el costo con deducible de $25,000..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl"
                    >
                      ← Cambiar Fecha
                    </button>
                    <button
                      type="submit"
                      className="px-8 py-3.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-lg border border-red-500 transition-all flex items-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Confirmar y Reservar Videollamada</span>
                    </button>
                  </div>
                </div>
              )}

            </form>
          ) : (
            /* Booking Success Confirmation Screen */
            <div className="text-center py-8 space-y-6 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-emerald-950 text-emerald-400 flex items-center justify-center mx-auto border-2 border-emerald-500 shadow-xl">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block">
                  ¡Videollamada Agendada Con Éxito!
                </span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-white">
                  Nos vemos el {formData.date} a las {formData.timeSlot}
                </h3>
                <p className="text-slate-300 text-sm max-w-lg mx-auto">
                  Hemos registrado tu sesión con la <strong className="text-white">Lic. Yolanda Bañuelos</strong>. Te enviamos una confirmación por correo electrónico a <span className="text-blue-300 font-semibold">{formData.email}</span> con el enlace de Google Meet.
                </p>
              </div>

              {/* Summary Details Box */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 max-w-md mx-auto text-left space-y-2 text-xs">
                <div className="flex justify-between border-b border-slate-900 pb-2">
                  <span className="text-slate-400">Asunto:</span>
                  <span className="font-bold text-white">{formData.serviceType}</span>
                </div>
                <div className="flex justify-between border-b border-slate-900 pb-2">
                  <span className="text-slate-400">Titular:</span>
                  <span className="font-bold text-white">{formData.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">WhatsApp Registrado:</span>
                  <span className="font-bold text-emerald-400">{formData.phone}</span>
                </div>
              </div>

              {/* Direct Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button
                  onClick={handleWhatsAppNotify}
                  className="w-full sm:w-auto px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enviar Recordatorio por WhatsApp</span>
                </button>

                <button
                  onClick={() => setIsSubmitted(false)}
                  className="w-full sm:w-auto px-5 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl"
                >
                  Agendar Otra Cita
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
