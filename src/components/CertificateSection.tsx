import React from 'react';
import { Award, ShieldCheck, FileCheck2, Building2, CheckCircle2, Lock, ExternalLink, QrCode } from 'lucide-react';
import { CERTIFICATE_INFO, AGENT_PROFILE } from '../data/insuranceData';

interface CertificateSectionProps {
  onOpenCertificateModal: () => void;
  onScheduleCall: () => void;
}

export const CertificateSection: React.FC<CertificateSectionProps> = ({
  onOpenCertificateModal,
  onScheduleCall,
}) => {
  return (
    <section id="cedula" className="py-16 md:py-24 bg-slate-100 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-300 text-blue-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-4 h-4 text-amber-600" />
            Legitimidad y Transparencia Garantizada
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Cédula Profesional de Agente Certificada Ante la CNSF
          </h2>
          <p className="mt-3 text-slate-600 text-base leading-relaxed">
            Para tu tranquilidad y seguridad jurídica, toda la asesoría es brindada por una agente con registro vigente expedido por la Comisión Nacional de Seguros y Fianzas (órgano desconcentrado de la Secretaría de Hacienda y Crédito Público).
          </p>
        </div>

        {/* Certificate Display Document Container */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl border-4 border-slate-900 p-6 md:p-10 relative overflow-hidden">
          
          {/* Ornamental Frame Corners */}
          <div className="absolute top-3 left-3 w-8 h-8 border-t-4 border-l-4 border-amber-500 pointer-events-none" />
          <div className="absolute top-3 right-3 w-8 h-8 border-t-4 border-r-4 border-amber-500 pointer-events-none" />
          <div className="absolute bottom-3 left-3 w-8 h-8 border-b-4 border-l-4 border-amber-500 pointer-events-none" />
          <div className="absolute bottom-3 right-3 w-8 h-8 border-b-4 border-r-4 border-amber-500 pointer-events-none" />

          {/* Top Document Header */}
          <div className="text-center border-b-2 border-slate-200 pb-6 mb-8">
            <div className="flex items-center justify-center gap-2 mb-2 text-slate-700 font-serif font-bold text-sm uppercase tracking-widest">
              <Building2 className="w-5 h-5 text-blue-900" />
              <span>Estados Unidos Mexicanos • Secretaría de Hacienda y Crédito Público</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-serif font-extrabold text-blue-950 uppercase tracking-wide">
              Comisión Nacional de Seguros y Fianzas
            </h3>
            <p className="text-xs text-slate-500 font-mono mt-1">
              REGISTRO PÚBLICO DE AGENTES DE SEGUROS Y FIANZAS
            </p>
          </div>

          {/* Certificate Main Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-8">
            
            {/* Left Photo / Seal */}
            <div className="md:col-span-4 flex flex-col items-center justify-center text-center">
              <div className="relative mb-3">
                <div className="w-36 h-36 rounded-2xl overflow-hidden border-4 border-slate-900 shadow-md">
                  <img
                    src={AGENT_PROFILE.avatarUrl}
                    alt={CERTIFICATE_INFO.agentName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-3 -right-2 bg-amber-500 text-slate-950 font-black text-[10px] uppercase px-2 py-1 rounded-md border-2 border-slate-900 shadow">
                  SELLO CNSF
                </div>
              </div>

              <div className="mt-2 text-center">
                <span className="text-xs font-bold text-slate-500 block uppercase">Nº de Cédula Oficial</span>
                <span className="text-xl font-black font-mono text-blue-900 bg-blue-50 px-3 py-1 rounded-lg border border-blue-200 inline-block mt-1">
                  {CERTIFICATE_INFO.licenseNumber}
                </span>
              </div>
            </div>

            {/* Right Certificate Wording */}
            <div className="md:col-span-8 space-y-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                
                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Agente Autorizado</span>
                  <h4 className="text-lg font-extrabold text-slate-900">{CERTIFICATE_INFO.agentName}</h4>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Tipo de Autorización</span>
                  <p className="text-xs font-semibold text-slate-800">{CERTIFICATE_INFO.licenseType}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Fecha de Registro</span>
                    <span className="text-xs font-bold text-slate-900">{CERTIFICATE_INFO.validFrom}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Vigencia Oficial</span>
                    <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {CERTIFICATE_INFO.validUntil}
                    </span>
                  </div>
                </div>

              </div>

              {/* Covered Scope */}
              <div>
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                  Facultad Legal para Asesorar en:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {CERTIFICATE_INFO.allowedBranches.map((branch, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-emerald-50 text-emerald-950 p-2 rounded-lg border border-emerald-200 font-medium">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <span>{branch}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Stamp & Footer of Certificate */}
          <div className="bg-slate-900 text-white rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-slate-800 rounded-xl text-amber-400">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Certificado Protegido por Seguro de Responsabilidad Civil</p>
                <p className="text-[11px] text-slate-300">Garantía de asesoría regulada por CONDUSEF e impositiva conforme a Ley.</p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <button
                onClick={onOpenCertificateModal}
                className="w-full md:w-auto px-5 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <FileCheck2 className="w-4 h-4" />
                <span>Verificar Estatus en Línea</span>
              </button>

              <button
                onClick={onScheduleCall}
                className="w-full md:w-auto px-5 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <span>Agendar Videollamada</span>
              </button>
            </div>
          </div>

        </div>

        {/* 3 Pillars of Working with a Certified Agent */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-12">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center mx-auto font-bold text-xl">
              1
            </div>
            <h4 className="font-bold text-slate-900 text-base">Trato Directo y Humano</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Sin call-centers despersonalizados ni bots. Hablas directamente con la Lic. Sofía Mendoza para resolver cualquier urgencia o trámite.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-red-100 text-red-900 flex items-center justify-center mx-auto font-bold text-xl">
              2
            </div>
            <h4 className="font-bold text-slate-900 text-base">Respaldo Financiero Real</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Tus trámites, recibos de pago y emisión de pólizas se realizan con los portales oficiales de las aseguradoras reguladas en México.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center mx-auto font-bold text-xl">
              3
            </div>
            <h4 className="font-bold text-slate-900 text-base">Defensa de tu Reclamación</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              En caso de evento médico o reembolso, supervisamos que la aseguradora pague en tiempo y forma conforme al contrato acordado.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
