import { Calendar, CheckCircle2, Mail, ShieldCheck, Stethoscope, Wrench } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';

export function ComingSoonPage() {
  const { content } = useSiteContent();
  const { profile, contact } = content;

  const upcomingHighlights = [
    {
      icon: Stethoscope,
      title: 'Physician Profile & Credentials',
      description: 'Clinical background, qualifications, and specialist expertise.',
    },
    {
      icon: ShieldCheck,
      title: 'Medical Services & Care',
      description: 'Detailed overview of consultations, preventive care, and specialties.',
    },
    {
      icon: Calendar,
      title: 'Appointment Scheduling',
      description: 'Seamless online appointment requests and direct consultation inquiries.',
    },
  ];

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-medical-950 via-medical-900 to-slate-950 text-white">
      {/* Subtle ambient medical glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[28rem] w-[28rem] rounded-full bg-medical-600/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[22rem] w-[22rem] rounded-full bg-emerald-500/10 blur-3xl"
      />

      {/* Top Bar */}
      <header className="relative z-10 border-b border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-medical-100 ring-1 ring-white/15">
              <Stethoscope className="h-5 w-5" />
            </span>
            <div>
              <p className="font-serif text-lg font-bold tracking-tight text-white">
                {profile.fullName}, {profile.credentials}
              </p>
              <p className="text-xs text-slate-300">bsyahya.com</p>
            </div>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Domain Live &amp; Verified
          </span>
        </div>
      </header>

      {/* Main Banner */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-200">
            <Wrench className="h-3.5 w-3.5" />
            Website Under Construction • Launching Soon
          </div>

          <h1 className="mt-6 font-serif text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Official Medical Portal for{' '}
            <span className="text-medical-100">{profile.fullName}</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Our domain <strong className="font-semibold text-white">bsyahya.com</strong> is active
            and secured with SSL. We are currently crafting a modern digital experience for
            patients, referrals, and medical consultations.
          </p>

          {/* Status Banner Card */}
          <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm sm:p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Site Development Actively in Progress
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Domain, SSL encryption, and core architecture are live. Full launch coming
                    shortly.
                  </p>
                </div>
              </div>

              <a
                href={`mailto:${contact.email}`}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-medical-950 shadow-sm transition hover:bg-medical-50"
              >
                <Mail className="h-4 w-4" />
                {contact.email}
              </a>
            </div>
          </div>
        </div>

        {/* Upcoming Features Grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {upcomingHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xs"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-medical-600/20 text-medical-100">
                  <Icon className="h-4 w-4" />
                </span>
                <h2 className="mt-4 font-serif text-base font-bold text-white">{item.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{item.description}</p>
              </div>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {profile.fullName}, {profile.credentials} • bsyahya.com
          </p>
          <p className="text-slate-400">Official Practice Website — Coming Soon</p>
        </div>
      </footer>
    </div>
  );
}
