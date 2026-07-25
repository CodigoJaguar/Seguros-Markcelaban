export interface CertificateData {
  agentName: string;
  licenseNumber: string;
  licenseType: string;
  authority: string;
  validFrom: string;
  validUntil: string;
  status: 'VIGENTE' | 'SUSPENDIDA' | 'EN_RENOVACION';
  allowedBranches: string[];
  rfc: string;
  qrCodeUrl?: string;
}

export interface InsuranceOption {
  id: string;
  title: string;
  category: 'MAYORES' | 'MENORES' | 'INTEGRAL';
  badge: string;
  shortDesc: string;
  keyBenefits: string[];
  idealFor: string;
  averageMonthlyMXN: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  location: string;
  type: string;
  quote: string;
  rating: number;
  claimStory: string;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'MAYORES' | 'MENORES' | 'CEDULA' | 'DEDUCIBLES' | 'IMPUESTOS';
}

export interface BookingFormData {
  serviceType: string;
  date: string;
  timeSlot: string;
  fullName: string;
  email: string;
  phone: string;
  familyMembersCount: number;
  currentInsurance: string;
  notes: string;
}

export interface QuoteInputs {
  coverageType: 'MAYORES' | 'MENORES' | 'INTEGRAL';
  members: 'INDIVIDUAL' | 'PAREJA' | 'FAMILIAR' | 'PYME';
  ageGroup: '18-29' | '30-45' | '46-60' | '61+';
  hospitalLevel: 'BASICO' | 'INTERMEDIO' | 'AAA_VIP';
  includeMaternity: boolean;
  budgetMXN: number;
}
