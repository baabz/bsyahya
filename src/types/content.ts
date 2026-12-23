export interface Qualification {
  id: string;
  degree: string;
  institution: string;
  year: string;
  details?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export interface LeadershipRole {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export interface AcademicPresentation {
  id: string;
  title: string;
  venue: string;
  date: string;
  topic: string;
}

export interface MedicalService {
  id: string;
  title: string;
  category: string;
  description: string;
  duration?: string;
  featured?: boolean;
}

export interface ClinicContact {
  clinicName: string;
  address: string;
  phone: string;
  whatsappNumber: string; // Digits only with country code; leave empty until approved
  email: string;
  hours: {
    days: string;
    time: string;
  }[];
}

export interface DoctorProfile {
  fullName: string;
  credentials: string;
  specialty: string;
  tagline: string;
  shortBio: string;
  fullBio: string;
  yearsExperience: number;
  licenseNote: string;
  portraitUrl: string;
  languages: string[];
  qualifications: Qualification[];
  experience: ExperienceItem[];
  leadership: LeadershipRole[];
  presentations: AcademicPresentation[];
}

export interface SiteContent {
  profile: DoctorProfile;
  services: MedicalService[];
  contact: ClinicContact;
  updatedAt: string;
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface AppointmentPayload {
  patientName: string;
  email: string;
  phone: string;
  serviceId: string;
  serviceTitle: string;
  preferredDate: string;
  preferredTime: string;
  consultationType: 'in-person' | 'telemedicine';
  notes: string;
}

export interface AppointmentRecord extends AppointmentPayload {
  id: string;
  status: AppointmentStatus;
  createdAt: string;
}
