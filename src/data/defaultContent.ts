import type { SiteContent } from '@/types/content';

export const defaultSiteContent: SiteContent = {
  profile: {
    fullName: 'Dr. Bilal Shuaibu Yahya',
    credentials: 'MBBS, MWACS',
    specialty: 'Surgery & Urology · MAUTH, Yola',
    tagline:
      'Committed to safe, evidence-based surgical and urological care paired with healthcare leadership.',
    shortBio:
      'Medical doctor and Member of the West African College of Surgeons (MWACS) specializing in surgical and urological care at Modibbo Adama University Teaching Hospital (MAUTH), Yola, Adamawa State.',
    fullBio:
      'Dr. Bilal Shuaibu Yahya is a Nigerian physician and Member of the West African College of Surgeons (Faculty of Surgery) with clinical training spanning general surgery, urology, perioperative care, and hospital practice management. Alongside his clinical work in the Department of Surgery at Modibbo Adama University Teaching Hospital (MAUTH), Yola, he serves in medical leadership as Public Relations Officer of the Nigerian Medical Association (NMA), Adamawa State Chapter, and holds credentials in Project Management (CAPM) and Human Resource Management.',
    yearsExperience: 8,
    licenseNote:
      'MDCN Registered Medical Practitioner · Member, West African College of Surgeons (MWACS)',
    portraitUrl: '/images/dr-bilal-yahya.jpg',
    languages: ['English', 'Hausa', 'Fulfulde', 'Arabic'],
    qualifications: [
      {
        id: 'qual-mwacs',
        degree: 'Membership, West African College of Surgeons (MWACS)',
        institution: 'West African College of Surgeons — Faculty of Surgery',
        year: '2025',
        details: 'Postgraduate surgical membership qualification (April 2025)',
      },
      {
        id: 'qual-bssc',
        degree: 'Basic Surgical Skills Course (BSSC)',
        institution: 'West African College of Surgeons',
        year: '2024',
        details: 'Operative surgical principles and safe theatre technique',
      },
      {
        id: 'qual-rev',
        degree: 'Integrated Revision Course in Clinical Surgery',
        institution: 'Postgraduate Surgical Training',
        year: '2023',
        details: 'Comprehensive clinical surgery and perioperative assessment',
      },
      {
        id: 'qual-capm',
        degree: 'Certified Associate in Project Management (CAPM) & HRM',
        institution: 'Project Management & Human Resource Management Certifications',
        year: '2019 – 2020',
        details: 'Healthcare operations, team coordination, and clinical administration',
      },
      {
        id: 'qual-mbbs',
        degree: 'Bachelor of Medicine, Bachelor of Surgery (M.B.B.S.)',
        institution: 'University of Maiduguri, Borno State',
        year: '2010 – 2017',
        details: 'Undergraduate medical degree',
      },
    ],
    experience: [
      {
        id: 'exp-mauth',
        role: 'Surgical Resident (Urology Unit, Department of Surgery)',
        organization: 'Modibbo Adama University Teaching Hospital (MAUTH), Yola',
        period: 'Jul 2021 – Present',
        summary:
          'Clinical evaluation and diagnosis of surgical and urological conditions, operative procedures, preoperative and postoperative care, ward rounds, and academic clinical seminars.',
      },
      {
        id: 'exp-galbose',
        role: 'Clinical Consultant & Practice Manager (Former)',
        organization: 'Gal-Bose Clinic & Hospital, Jimeta-Yola',
        period: 'Former Role',
        summary:
          'Provided outpatient and surgical consultations while overseeing clinical operations, workflow coordination, and healthcare service management.',
      },
      {
        id: 'exp-fmc-mo',
        role: 'Medical Officer',
        organization: 'Federal Medical Centre, Yola',
        period: 'Jun 2020 – Jun 2021',
        summary:
          'Managed acute inpatient and outpatient medical and surgical presentations, emergency stabilization, and multidisciplinary referrals.',
      },
      {
        id: 'exp-agmc',
        role: 'Medical Officer (NYSC)',
        organization: 'Adamawa-German Medical Centre, Yola',
        period: 'Jun 2019 – Jun 2020',
        summary:
          'Delivered primary and hospital-based clinical consultations, patient follow-up, and preventive health education.',
      },
      {
        id: 'exp-freedom',
        role: 'Medical Officer',
        organization: 'Freedom Polyclinic, Yola',
        period: 'Jan 2019 – May 2019',
        summary:
          'Outpatient clinical care, diagnostic evaluation, and continuity of patient management.',
      },
      {
        id: 'exp-ho',
        role: 'House Officer',
        organization: 'Federal Medical Centre, Yola',
        period: 'Jan 2018 – Dec 2018',
        summary:
          'Completed mandatory clinical internship rotations across Surgery, Internal Medicine, Paediatrics, and Obstetrics & Gynaecology.',
      },
    ],
    leadership: [
      {
        id: 'lead-nma-pro',
        role: 'Public Relations Officer (P.R.O.)',
        organization: 'Nigerian Medical Association (NMA), Adamawa State Chapter',
        period: 'State Officers Committee',
        summary:
          'Representing the association in public health communication, institutional stakeholder engagements, and community health advocacy across Adamawa State.',
      },
      {
        id: 'lead-pw-loc',
        role: 'Secretary, Local Organizing Committee (LOC)',
        organization: 'NMA Adamawa State Physicians’ Week 2025',
        period: '2025',
        summary:
          'Coordinated scientific sessions, community outreach visits, stakeholder invitations, and programme execution for the state-wide Physicians’ Week.',
      },
      {
        id: 'lead-ard',
        role: 'Active Member & Financial Committee Leadership',
        organization: 'Association of Resident Doctors (ARD), MAUTH Yola',
        period: 'MAUTH, Yola',
        summary:
          'Contributed to resident welfare, AGM financial reporting, and institutional accreditation initiatives within the teaching hospital.',
      },
    ],
    presentations: [
      {
        id: 'pres-1',
        title: 'The Solitary Kidney: Health and Disease',
        venue: 'Urology Unit, Department of Surgery, MAUTH Yola',
        date: 'August 2025',
        topic: 'Renal & Urological Surgery',
      },
      {
        id: 'pres-2',
        title: 'Physiology of Erection: Pathophysiology & Clinical Correlations',
        venue: 'Urology Unit, Department of Surgery, MAUTH Yola',
        date: 'July 2025',
        topic: 'Andrology & Urology',
      },
      {
        id: 'pres-3',
        title: 'Physiology of Micturition & Clinical Correlations',
        venue: 'Urology Unit, Department of Surgery, MAUTH Yola',
        date: 'June 2025',
        topic: 'Functional Urology',
      },
      {
        id: 'pres-4',
        title: 'Urinary Tract Infections: Simple and Complicated Management',
        venue: 'Urology Unit, Department of Surgery, MAUTH Yola',
        date: 'May 2025',
        topic: 'Infectious Urology',
      },
      {
        id: 'pres-5',
        title: 'Journal Review: Indications and Outcomes of Re-Laparotomy',
        venue: 'Department of Surgery, MAUTH Yola',
        date: 'July 2024',
        topic: 'General Surgery Research',
      },
    ],
  },
  services: [
    {
      id: 'srv-1',
      title: 'General Surgical Assessment & Consultation',
      category: 'General Surgery',
      description:
        'Thorough diagnostic evaluation of surgical conditions, clinical examination, investigation review, and clear discussion of treatment options.',
      duration: '30 – 45 mins',
      featured: true,
    },
    {
      id: 'srv-2',
      title: 'Urological Evaluation & Care',
      category: 'Urology',
      description:
        'Assessment and management guidance for urinary tract infections, kidney and bladder concerns, prostate health, and related urological conditions.',
      duration: '30 – 45 mins',
      featured: true,
    },
    {
      id: 'srv-3',
      title: 'Preoperative & Postoperative Follow-Up',
      category: 'Perioperative Care',
      description:
        'Structured preparation prior to surgical procedures, wound monitoring, recovery guidance, and continuity of postoperative care.',
      duration: '30 mins',
      featured: true,
    },
    {
      id: 'srv-4',
      title: 'Telemedicine Inquiry & Second Opinion',
      category: 'Remote Consultation',
      description:
        'Remote review of clinical summaries, imaging or laboratory reports, and follow-up guidance for patients outside Yola.',
      duration: '20 – 30 mins',
      featured: false,
    },
  ],
  contact: {
    clinicName: 'Department of Surgery, MAUTH Yola',
    address: 'Modibbo Adama University Teaching Hospital, Yola, Adamawa State, Nigeria',
    phone: '',
    whatsappNumber: '',
    email: 'contact@bsyahya.com',
    hours: [
      { days: 'Monday – Friday', time: 'By Appointment / Clinical Schedule' },
      { days: 'Weekends', time: 'Scheduled Follow-Ups Only' },
    ],
  },
  updatedAt: new Date().toISOString(),
};
