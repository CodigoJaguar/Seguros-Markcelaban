import React from 'react';
import { X, ShieldCheck, Award, FileCheck2, Building2, CheckCircle2, QrCode, ExternalLink, Calendar, Lock } from 'lucide-react';
import { CERTIFICATE_INFO } from '../data/insuranceData';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScheduleCall: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ isOpen, onClose, onScheduleCall }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border-4 border-slate-900 text-slate-800 p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-500 hover:text-red-600 hover:bg-slate-100 rounded-full transition-colors"
          aria-label="Cerrar modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Certificate Header Banner */}
        <div className="border-b-2 border-slate-200 pb-6 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center font-bold shadow-md">
                <Award className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 block">
                  Comisión Nacional de Seguros y Fianzas (CNSF)
                </span>
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2">
                  Constancia de Registro de Agente de Seguros
                </h2>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              {CERTIFICATE_INFO.status} EN SISTEMA CNSF
            </span>
          </div>
          <p className="text-sm text-slate-600">
            Con fundamento en los articulos 2° y 3° del reglamento de agentes de seguros y de fianzas, la presente autorización faculta al agente a realizar actividades de intermediación y obliga a observar y cumplir la normativa que le resulta aplicable, a saber, Ley de instituciones de seguros y de fianzas, Reglamento de agentes de seguros y de fianzas, Circular única de seguros y fianzas y demás disposiciones de carácter general que al efecto se emitan.
          </p>
        </div>

        {/* Certificate Body */}
        <div className="bg-slate-50 rounded-xl p-5 md:p-6 border border-slate-200 relative overflow-hidden mb-6">
          {/* Watermark effect */}
          <div className="absolute right-4 bottom-4 opacity-5 pointer-events-none">
            <ShieldCheck className="w-64 h-64 text-slate-900" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Agente de Seguros Titular</span>
              <p className="text-lg font-extrabold text-slate-900 mb-4">{CERTIFICATE_INFO.agentName}</p>

              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Número de Cédula Profesional</span>
              <p className="text-base font-bold text-blue-900 font-mono bg-blue-50 px-3 py-1.5 rounded-md inline-block border border-blue-200 mb-4">
                {CERTIFICATE_INFO.licenseNumber}
              </p>

              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Tipo de Cédula y Facultades</span>
              <p className="text-sm font-medium text-slate-700 mb-4">{CERTIFICATE_INFO.licenseType}</p>
            </div>

            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Autoridad Emisora</span>
              <p className="text-sm font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-800" />
                {CERTIFICATE_INFO.authority}
              </p>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">Fecha de expedición</span>
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {CERTIFICATE_INFO.validFrom}
                  </span>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">Vigencia hasta</span>
                  <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                    {CERTIFICATE_INFO.validUntil}
                  </span>
                </div>
              </div>

              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">RFC Registrado</span>
              <p className="text-xs font-mono font-medium text-slate-700 bg-white px-2.5 py-1 rounded border border-slate-200 inline-block">
                {CERTIFICATE_INFO.rfc}
              </p>
            </div>
          </div>

          {/* Ramas Autorizadas */}
          <div className="mt-6 pt-4 border-t border-slate-200">
            <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider block mb-2">
              Ramo y Operaciones Autorizadas para Asesoría y Contratación:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CERTIFICATE_INFO.allowedBranches.map((branch, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-800 bg-white p-2 rounded border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{branch}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Verification guarantee checklist */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-blue-900 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-blue-950">Garantía de Legitimidad y Asesoría Imparcial</h4>
              <p className="text-xs text-blue-900 mt-1 leading-relaxed">
                Estar acreditada ante la CNSF implica contar con seguro de responsabilidad civil vigente.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-200">
          <a
            href="https://www.gob.mx/cnsf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-blue-900 underline"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Portal Oficial de Registro CNSF
          </a>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors w-full sm:w-auto"
            >
              Cerrar
            </button>
            {/* <button
              onClick={() => {
                onClose();
                onScheduleCall();
              }}
              className="px-5 py-2.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              Agendar Videollamada
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};
