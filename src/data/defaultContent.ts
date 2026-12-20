import type { SiteContent } from '@/types/content';

export const defaultSiteContent: SiteContent = {
  profile: {
    fullName: 'Dr. B. S. Yahya',
    credentials: 'MBBS, MD',
    specialty: 'Consultant Medical Physician',
    tagline: 'Evidence-based clinical care delivered with clarity, compassion, and precision.',
    shortBio:
      'Dedicated medical physician committed to thorough clinical evaluation, preventive healthcare, and personalized long-term patient management.',
    fullBio:
      'Dr. B. S. Yahya provides comprehensive medical consultations grounded in modern clinical guidelines and patient-centered communication. Replace this biography via the Admin Dashboard or with the doctor’s official CV details.',
    yearsExperience: 10,
    licenseNote: 'Licensed Medical Practitioner • Update registration details in Admin CMS',
    portraitUrl: '',
    qualifications: [
      {
        id: 'qual-1',
        degree: 'Doctor of Medicine (MD / MBBS)',
        institution: 'Medical University (Update in Admin CMS)',
        year: '2016',
        details: 'Clinical Medicine & Patient Care',
      },
      {
        id: 'qual-2',
        degree: 'Postgraduate Fellowship / Residency',
        institution: 'Teaching Hospital (Update in Admin CMS)',
        year: '2021',
        details: 'Specialist Clinical Training',
      },
    ],
    experience: [
      {
        id: 'exp-1',
        role: 'Consultant Physician',
        organization: 'Medical Practice & Specialist Clinic',
        period: '2021 – Present',
        summary:
          'Leading outpatient consultations, chronic condition management, preventive screening, and multidisciplinary patient care.',
      },
      {
        id: 'exp-2',
        role: 'Senior Medical Officer',
        organization: 'General & Teaching Hospital',
        period: '2017 – 2021',
        summary:
          'Managed acute and complex clinical cases across inpatient wards and outpatient specialty clinics.',
      },
    ],
  },
  services: [
    {
      id: 'srv-1',
      title: 'Comprehensive Medical Consultation',
      category: 'Primary & Specialist Care',
      description:
        'Thorough diagnostic assessment, medical history review, physical evaluation, and tailored treatment planning.',
      duration: '30 – 45 mins',
      featured: true,
    },
    {
      id: 'srv-2',
      title: 'Chronic Disease Management',
      category: 'Long-Term Care',
      description:
        'Structured monitoring and medication optimization for hypertension, diabetes, and other ongoing conditions.',
      duration: '30 mins',
      featured: true,
    },
    {
      id: 'srv-3',
      title: 'Preventive Health & Screening',
      category: 'Preventive Medicine',
      description:
        'Executive health checkups, laboratory interpretation, risk assessment, and individualized wellness guidance.',
      duration: '45 mins',
      featured: true,
    },
    {
      id: 'srv-4',
      title: 'Telemedicine & Follow-Up Review',
      category: 'Remote Care',
      description:
        'Convenient virtual follow-up consultations for lab result reviews, prescription guidance, and ongoing care.',
      duration: '20 mins',
      featured: false,
    },
  ],
  contact: {
    clinicName: 'Dr. B. S. Yahya Medical Practice',
    address: 'Clinic Address Line, City, Country (Update in Admin CMS)',
    phone: '+234 800 000 0000',
    whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '2348000000000',
    email: 'contact@bsyahya.com',
    hours: [
      { days: 'Monday – Friday', time: '09:00 AM – 05:00 PM' },
      { days: 'Saturday', time: '10:00 AM – 02:00 PM' },
      { days: 'Sunday', time: 'By Emergency / Appointment Only' },
    ],
  },
  updatedAt: new Date().toISOString(),
};
