import React from 'react';
import { ShieldCheck, Video, Award, CheckCircle2, Star, Clock, Users, ArrowRight, Stethoscope, HeartPulse } from 'lucide-react';
import { AGENT_PROFILE, CERTIFICATE_INFO } from '../data/insuranceData';

interface HeroProps {
  onOpenCertificateModal: () => void;
  onScheduleCall: () => void;
  onOpenSimulator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCertificateModal, onScheduleCall, onOpenSimulator }) => {
  return (
    <section className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24">
      {/* Background Subtle Grid & Lighting Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* License & Authority Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/90 border border-slate-700/80 text-xs font-semibold text-slate-200 shadow-md">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <Award className="w-4 h-4 text-amber-400" />
              <span>Agente de Seguros Certificada CNSF</span>
              <span className="bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded text-[11px] font-bold">
                Cédula {AGENT_PROFILE.cnsfNumber}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-black text-white leading-tight tracking-tight">
              Protege la Salud y Tranquilidad de tu Familia con Asesoría{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-blue-200">
                Cercana, Clara y Sin Letras Chiquitas
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Especialista en <strong className="text-white font-semibold">Gastos Médicos Mayores y Menores</strong>. Te ayudo a comparar las mejores aseguradoras de México, reestructurar tu póliza actual o elegir el nivel hospitalario exacto para tu presupuesto.
            </p>

            {/* Benefit Highlights Pill Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-left max-w-xl mx-auto lg:mx-0">
              <div className="flex items-start gap-2.5 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-slate-200 leading-snug">
                  <strong className="text-white block font-semibold">Videollamada 100% Gratuita</strong>
                  Resuelve todas tus dudas sin ningún costo ni compromiso.
                </span>
              </div>

              <div className="flex items-start gap-2.5 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                <ShieldCheck className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-slate-200 leading-snug">
                  <strong className="text-white block font-semibold">Acompañamiento en Siniestros</strong>
                  Te respaldo directo en caso de hospitalización o reembolso.
                </span>
              </div>
            </div>

            {/* CTA Buttons Row (Contrast RED primary) */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onScheduleCall}
                className="w-full sm:w-auto px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded-xl shadow-xl shadow-red-950/40 transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-3 border border-red-500 group"
              >
                <Video className="w-5 h-5 text-white" />
                <span>Agendar Videollamada Informativa</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenSimulator}
                className="w-full sm:w-auto px-6 py-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm rounded-xl border border-slate-600 transition-colors flex items-center justify-center gap-2"
              >
                <Stethoscope className="w-4 h-4 text-blue-400" />
                <span>Simular Mi Cobertura ideal</span>
              </button>
            </div>

            {/* Quick Stats Bar */}
            <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-400" />
                <span><strong>380+</strong> familias protegidas</span>
              </div>
              <span className="text-slate-700">•</span>
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span><strong>4.9/5</strong> satisfacción cliente</span>
              </div>
              <span className="text-slate-700">•</span>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Respuesta en menos de 2 hrs</span>
              </div>
            </div>

          </div>

          {/* Right Column: Agent Profile Visual Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md bg-slate-900 rounded-3xl p-6 border-2 border-slate-700/80 shadow-2xl shadow-blue-950/50">
              
              {/* Outer Glow Badge */}
              <div className="absolute -top-3 -right-3 bg-red-600 text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg border border-red-400 flex items-center gap-1">
                <Award className="w-3.5 h-3.5" />
                <span>Asesora Certificada</span>
              </div>

              {/* Agent Photo Frame */}
              <div className="relative mb-5 rounded-2xl overflow-hidden border-2 border-slate-700 bg-slate-800 group">
                <img
                  src={AGENT_PROFILE.avatarUrl}
                  alt={AGENT_PROFILE.fullName}
                  referrerPolicy="no-referrer"
                  className="w-full h-80 object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                
                {/* Floating Info on Image */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-extrabold text-white">{AGENT_PROFILE.fullName}</h3>
                  <p className="text-xs text-blue-200 font-medium">{AGENT_PROFILE.title}</p>
                </div>
              </div>

              {/* License Quick Summary Box */}
              <div className="bg-slate-850 bg-slate-950/80 rounded-2xl p-4 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Cédula Oficial CNSF:</span>
                  <span className="font-mono font-bold text-amber-300">{AGENT_PROFILE.cnsfNumber}</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Estatus Legal:</span>
                  <span className="font-bold text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Vigente y Autorizada
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Especialidad:</span>
                  <span className="font-semibold text-slate-200">GMM, GMenores, Maternidad</span>
                </div>

                {/* Certificate trigger button */}
                <button
                  onClick={onOpenCertificateModal}
                  className="w-full mt-2 py-2.5 px-3 bg-blue-950/80 hover:bg-blue-900 text-blue-200 text-xs font-bold rounded-xl border border-blue-700/60 transition-colors flex items-center justify-center gap-2"
                >
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Ver Cédula Profesional Completa</span>
                </button>
              </div>

              {/* Direct Personal Guarantee */}
              <div className="mt-4 pt-3 border-t border-slate-800 text-center">
                <p className="text-xs italic text-slate-400">
                  "Mi compromiso es cuidarte como cuidarías a tu propia familia: con verdad, rapidez y respaldo total."
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
