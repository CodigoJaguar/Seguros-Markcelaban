import { CertificateData, InsuranceOption, Testimonial, FaqItem } from '../types';

export const AGENT_PROFILE = {
  fullName: 'Lic. Sofía Elena Mendoza R.',
  title: 'Asesora Certificada en Seguros de Salud y Gastos Médicos',
  cnsfNumber: 'C1948205',
  yearsOfExperience: 12,
  protectedFamilies: '380+',
  satisfactionRate: '99.2%',
  whatsappNumber: '525541928374',
  email: 'sofia.mendoza@seguros-salud.mx',
  officeLocation: 'Paseo de la Reforma 483, Cuauhtémoc, Ciudad de México',
  phoneDisplay: '+52 (55) 4192-8374',
  bio: 'Apasionada por brindar certidumbre financiera a las familias mexicanas. Mi misión es eliminar las letras chiquitas y encontrar el seguro de gastos médicos mayores o menores que realmente se ajuste a tus necesidades y presupuesto, acompañándote en cada siniestro o trámite.',
  avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
};

export const CERTIFICATE_INFO: CertificateData = {
  agentName: 'SOFÍA ELENA MENDOZA RAMÍREZ',
  licenseNumber: 'C1948205-CNSF',
  licenseType: 'CÉDULA TIPO B (Persona Física - Gastos Médicos, Accidentes y Vida)',
  authority: 'Comisión Nacional de Seguros y Fianzas (CNSF) / SHCP',
  validFrom: '15/MARZO/2014',
  validUntil: '15/MARZO/2028',
  status: 'VIGENTE',
  allowedBranches: [
    'Gastos Médicos Mayores Individual y Colectivo',
    'Gastos Médicos Menores y Prevención',
    'Accidentes Personales',
    'Vida y Salud Integrada'
  ],
  rfc: 'MERS850412H38',
};

export const PARTNER_INSURERS = [
  { name: 'GNP Seguros', logoText: 'GNP', color: 'bg-blue-900' },
  { name: 'AXA Seguros', logoText: 'AXA', color: 'bg-red-700' },
  { name: 'MetLife México', logoText: 'MetLife', color: 'bg-sky-700' },
  { name: 'Seguros Monterrey NY Life', logoText: 'Monterrey', color: 'bg-blue-800' },
  { name: 'Plan Seguro', logoText: 'Plan Seguro', color: 'bg-teal-700' },
  { name: 'Bupa México', logoText: 'Bupa', color: 'bg-cyan-800' },
  { name: 'Chubb Seguros', logoText: 'Chubb', color: 'bg-slate-800' },
];

export const INSURANCE_OPTIONS: InsuranceOption[] = [
  {
    id: 'gmm-fundamental',
    title: 'Gastos Médicos Mayores - Plan Familiar / Individual',
    category: 'MAYORES',
    badge: 'Protección Alta Especialidad',
    shortDesc: 'Respaldo financiero ilimitado o de alto tope para hospitalizaciones, cirugías, tratamientos oncológicos, terapia intensiva y tratamientos de alto costo.',
    keyBenefits: [
      'Cobertura hospitalaria en red médica nacional (Nivel Básico, Medio o VIP)',
      'Honorarios quirúrgicos y médicos tabulados claros',
      'Cobertura de Maternidad con apoyo económico directo',
      'Atención de urgencia médica en el extranjero',
      'Deducible y Coaseguro topados para proteger tus ahorros',
      'Amparo de recién nacido sin costo adicional los primeros días'
    ],
    idealFor: 'Familias, profesionistas independientes y personas que desean proteger su patrimonio contra enfermedades graves o accidentes severos.',
    averageMonthlyMXN: 'Desde $1,250 MXN / mes',
    iconName: 'ShieldPlus'
  },
  {
    id: 'gm-menores',
    title: 'Gastos Médicos Menores y Medicina Preventiva',
    category: 'MENORES',
    badge: 'Salud del Día a Día',
    shortDesc: 'Cobertura orientada a la prevención, consultas de rutina, pediatría, médicos generales, laboratorio, medicamentos y urgencias menores.',
    keyBenefits: [
      'Consultas con médicos de red a costo simbólico ($100 - $250 MXN) o $0 copago',
      'Check-ups preventivos anuales con biometría, química sanguínea y electrocardiograma',
      'Atención médica domiciliaria y videoconsultas 24/7 ilimitadas',
      'Red de descuentos de hasta 50% en laboratorios y farmacias',
      'Urgencias menores (curaciones, fracturas simples, esguinces)',
      'Servicio de ambulancia terrestre de urgencia sin costo'
    ],
    idealFor: 'Familias con niños pequeños, adultos mayores o personas que buscan reducir el gasto corriente diario en consultas y medicamentos.',
    averageMonthlyMXN: 'Desde $450 MXN / mes',
    iconName: 'Stethoscope'
  },
  {
    id: 'plan-integral-360',
    title: 'Plan Integral 360° (Mayores + Menores)',
    category: 'INTEGRAL',
    badge: 'Máxima Tranquilidad',
    shortDesc: 'La combinación perfecta: la prevención cotidiana de los gastos menores unida al blindaje catastrófico de los gastos médicos mayores.',
    keyBenefits: [
      '0 deducible en accidentes graves',
      'Acompañamiento personalizado directo con la Lic. Sofía Mendoza',
      'Descuentos en deducible por permanencia sin siniestralidad',
      'Asistencia médica telefónica y nutricional 24/7',
      'Red hospitalaria preferencial con ingreso directo sin anticipo',
      'Asesoría fiscal para deducir el 100% en tu declaración anual SAT'
    ],
    idealFor: 'Personas que buscan cobertura completa desde un dolor de garganta cotidiano hasta cirugías de alta complejidad.',
    averageMonthlyMXN: 'Desde $1,680 MXN / mes',
    iconName: 'HeartPulse'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    clientName: 'Dra. Carmen Villalobos & Familia',
    location: 'Ciudad de México',
    type: 'Gastos Médicos Mayores Familiar',
    quote: 'Cuando a mi esposo le diagnosticaron una pancreatitis aguda que requirió 10 días en terapia intensiva, Sofía estuvo al teléfono a la 1:00 AM para autorizar la carta pase. La cuenta hospitalaria superó los $850,000 pesos y gracias a su asesoría previa solo pagamos nuestro deducible pactado. Su calidad humana es invaluable.',
    rating: 5,
    claimStory: 'Pago directo hospitalario de $850,000 MXN en Hospital Ángeles.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: '2',
    clientName: 'Ing. Roberto Garza',
    location: 'Monterrey, N.L.',
    type: 'Plan Integral de Salud',
    quote: 'Llevaba años pagando una póliza carísima con otro agente que nunca me contestaba las dudas. Sofía revisó mi póliza antigua, reestructuró el deducible y me ahorró $18,000 pesos anuales dándome incluso MEJOR nivel hospitalario. Además, sus explicaciones son transparentes.',
    rating: 5,
    claimStory: 'Reestructuración de póliza previa con ahorro del 25% anual.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: '3',
    clientName: 'Lic. Mariana Fernández',
    location: 'Guadalajara, Jal.',
    type: 'Maternidad y Gastos Menores',
    quote: 'Agendé mi videollamada con Sofía estando de 2 meses de embarazo. Me explicó detalladamente los periodos de espera y cómo activar el apoyo de maternidad. El nacimiento de mi bebé estuvo protegido sin ningún contratiempo. Es una profesional super dedicada.',
    rating: 5,
    claimStory: 'Programación de cesárea y protección del recién nacido desde el día 1.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Qué diferencia principal hay entre Gastos Médicos Mayores y Menores?',
    answer: 'Gastos Médicos Mayores te protege financieramente ante eventos graves o catastróficos (hospitalizaciones, cirugías, tratamientos oncológicos, terapia intensiva). Gastos Médicos Menores está enfocado en la salud cotidiana: consultas de rutina, pediatría, médicos generales, análisis de laboratorio, check-ups y medicamentos.',
    category: 'MAYORES'
  },
  {
    question: '¿Por qué es importante validar el número de Cédula Profesional del agente?',
    answer: 'El número de Cédula otorgado por la CNSF (Comisión Nacional de Seguros y Fianzas) garantiza que el agente acreditó los exámenes de ley, cuenta con seguro de responsabilidad civil profesional vigente y está sujeto a la supervisión de la Secretaría de Hacienda. Trabajar con un agente certificado te protege contra fraudes y te garantiza asesoría legal e imparcial.',
    category: 'CEDULA'
  },
  {
    question: '¿Qué es el Deducible y el Coaseguro y cómo se calculan?',
    answer: 'El Deducible es una cantidad fija en dinero que pagas tú al inicio del siniestro antes de que entre la aseguradora. El Coaseguro es un porcentaje (normalmente entre 10% y 15%) sobre el saldo total restante, el cual siempre cuenta con un TOPE MÁXIMO en pesos para evitar que pagues sumas excesivas. En nuestra videollamada te mostraré simulaciones exactas.',
    category: 'DEDUCIBLES'
  },
  {
    question: '¿Es verdad que los seguros de Gastos Médicos Mayores son 100% deducibles de impuestos?',
    answer: '¡Sí! De acuerdo con la Ley del Impuesto Sobre la Renta en México, las primas pagadas por seguros de gastos médicos para ti, tu cónyuge, tus padres o tus hijos son deducciones personales en tu declaración anual del SAT, lo que suele generar un saldo a favor en tu devolución.',
    category: 'IMPUESTOS'
  },
  {
    question: '¿Las asesorías por videollamada tienen algún costo o compromiso?',
    answer: 'Absolutamente NINGUNO. Mi asesoría, cotizaciones y revisiones de pólizas actuales son 100% gratuitas. Las aseguradoras nos pagan a los agentes una comisión administrativa estandarizada, por lo que a ti te cuesta exactamente lo mismo contratar directamente que conmigo, pero conmigo obtienes un acompañamiento humano personalizado 24/7.',
    category: 'MAYORES'
  },
  {
    question: '¿Qué ocurre si ya cuento con una condición o enfermedad preexistente?',
    answer: 'Analizaremos tu caso particular con total confidencialidad. Algunas aseguradoras pueden aceptar condiciones preexistentes mediante endosos con extraprima, periodos de espera o exclusiones específicas. Transparencia total antes de firmar cualquier solicitud.',
    category: 'MAYORES'
  }
];

export const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM'
];
