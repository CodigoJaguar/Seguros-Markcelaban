import React, { useState, useEffect } from 'react';
import { ShieldCheck, Video, PhoneCall, Menu, X, Award, Stethoscope, MessageSquare } from 'lucide-react';
import { AGENT_PROFILE, CERTIFICATE_INFO } from '../data/insuranceData';

interface NavbarProps {
  onOpenCertificateModal: () => void;
  onScheduleCall: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCertificateModal, onScheduleCall }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Gastos Médicos Mayores y Menores', href: '#coberturas' },
    { name: 'Cédula Profesional', href: '#cedula' },
    { name: 'Simulador', href: '#simulador' },
    { name: 'Filosofía', href: '#filosofia' },
    // { name: 'Testimonios', href: '#testimonios' },
    { name: 'Preguntas', href: '#faq' },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full font-sans">
      {/* Top Emergency / Hotline Banner in Navy + Red Accent */}
      <div className="bg-slate-950 text-white text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/80">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Cédula CNSF {CERTIFICATE_INFO.licenseNumber} Vigente
            </span>
            <span className="hidden md:inline text-slate-400">|</span>
            <span className="hidden md:inline text-slate-300">
              Asesoría Gratuita y Personalizada para Familias y Empresas
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-300">
            <button 
              onClick={onOpenCertificateModal}
              className="hover:text-amber-300 underline flex items-center gap-1 font-medium transition-colors"
            >
              <Award className="w-3.5 h-3.5 text-amber-400" />
              Verificar Cédula
            </button>
            <span className="text-slate-600">|</span>
            <a 
              href={`https://wa.me/${AGENT_PROFILE.whatsappNumber}?text=Hola%20Lic.%20Sof%C3%ADa,%20deseo%20informaci%C3%B3n%20sobre%20Seguros%20de%20Gastos%20M%C3%A9dicos.`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400 font-semibold flex items-center gap-1 transition-colors text-emerald-400"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              WhatsApp Directo
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav 
        className={`w-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-slate-900/95 backdrop-blur-md text-white shadow-xl py-3 border-b border-slate-800' 
            : 'bg-slate-900 text-white py-4 border-b border-slate-800'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand / Agent Name */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-700 to-slate-900 text-white flex items-center justify-center font-bold shadow-lg border border-blue-500/30 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base md:text-lg tracking-tight text-white">
                  Yolanda Bañuelos
                </span>
                <span className="text-[10px] uppercase tracking-wider font-bold bg-blue-900/80 text-blue-200 px-1.5 py-0.5 rounded border border-blue-700/50">
                  Agente CNSF
                </span>
              </div>
              <span className="text-xs text-slate-300 block -mt-0.5 font-medium">
                Gastos Médicos Mayores y Menores
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-xs font-semibold text-slate-200 hover:text-white transition-colors py-1 relative group"
              >
                {link.name}
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-red-500 transition-all duration-200 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Right Action CTA Button (RED CONTRAST) */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onScheduleCall}
              className="relative group bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-red-900/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 border border-red-500"
            >
              <Video className="w-4 h-4 text-white animate-pulse" />
              <span>Agendar Videollamada</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-t border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-fade-in">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="block w-full text-left py-2 px-3 text-sm font-medium text-slate-200 hover:text-white hover:bg-slate-800 rounded-lg"
              >
                {link.name}
              </button>
            ))}

            <div className="pt-3 border-t border-slate-800 space-y-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenCertificateModal();
                }}
                className="w-full py-2.5 px-3 bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold rounded-xl flex items-center justify-center gap-2 border border-amber-500/30"
              >
                <Award className="w-4 h-4 text-amber-400" />
                Ver Cédula Profesional CNSF
              </button>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onScheduleCall();
                }}
                className="w-full py-3 px-3 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-md"
              >
                <Video className="w-4 h-4 text-white" />
                Agendar Videollamada Informativa
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
