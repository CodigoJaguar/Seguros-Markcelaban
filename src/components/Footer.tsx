import React from 'react';
import { ShieldCheck, Award, MapPin, Phone, Mail, Clock, ExternalLink, Heart } from 'lucide-react';
import { AGENT_PROFILE, CERTIFICATE_INFO, PARTNER_INSURERS } from '../data/insuranceData';

interface FooterProps {
  onOpenCertificateModal: () => void;
  onScheduleCall: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCertificateModal, onScheduleCall }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 font-sans border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Col 1: Brand & Agent Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-900 text-amber-400 flex items-center justify-center font-bold shadow-md border border-blue-700">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-white">{AGENT_PROFILE.fullName}</h3>
                <p className="text-xs text-blue-300 font-medium">{AGENT_PROFILE.title}</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Asesoría profesional, humana e independiente en seguros de gastos médicos mayores y menores. Blindamos la salud de tu familia con cero letras chiquitas.
            </p>

            {/* License Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-amber-300 font-mono">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Cédula CNSF: {CERTIFICATE_INFO.licenseNumber} (Vigente)</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Navegación Rápida</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#coberturas" className="hover:text-white transition-colors">
                  Gastos Médicos Mayores vs Menores
                </a>
              </li>
              <li>
                <button onClick={onOpenCertificateModal} className="hover:text-amber-300 transition-colors text-left">
                  Validación de Cédula Profesional CNSF
                </button>
              </li>
              <li>
                <a href="#simulador" className="hover:text-white transition-colors">
                  Simulador de Coberturas y Deducibles
                </a>
              </li>
              <li>
                <a href="#testimonios" className="hover:text-white transition-colors">
                  Casos de Éxito de Clientes
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Preguntas Frecuentes
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Contact */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Contacto Directo</h4>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>{AGENT_PROFILE.officeLocation}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{AGENT_PROFILE.phoneDisplay}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{AGENT_PROFILE.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <span>Atención: Lunes a Viernes 09:00 - 19:00 hrs | Urgencias 24/7</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onScheduleCall}
                className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
              >
                Agendar Videollamada Informativa
              </button>
            </div>
          </div>

        </div>

        {/* Regulatory Disclaimer Box */}
        <div className="border-t border-slate-800 pt-8 pb-4 text-[11px] text-slate-500 space-y-2">
          <p>
            <strong>Aviso Legal y de Regulación:</strong> La Lic. Sofía Elena Mendoza Ramírez actúa como Agente de Seguros Apoderado de acuerdo con la Ley de Instituciones de Seguros y de Fianzas. Cédula Tipo B autorizada por la Comisión Nacional de Seguros y Fianzas (CNSF). Los productos de seguros comercializados son emitidos directamente por las instituciones de seguros autorizadas en México (GNP, AXA, MetLife, Seguros Monterrey NY Life, Plan Seguro, Bupa, Chubb).
          </p>
          <p>
            Derechos Reservados © {new Date().getFullYear()} Sofía Mendoza Seguros. Todos los logotipos y marcas comerciales pertenecen a sus respectivos titulares regulados.
          </p>
        </div>

      </div>
    </footer>
  );
};
