import { ArrowUpRight, Mail } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';

export function ComingSoonPage() {
  const { content } = useSiteContent();
  const { profile, contact } = content;

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      {/* Minimal editorial header */}
      <header className="border-b border-slate-200">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
          <div>
            <p className="font-serif text-lg font-semibold tracking-tight text-slate-950">
              {profile.fullName}, {profile.credentials}
            </p>
            <p className="text-xs text-slate-500">{profile.specialty}</p>
          </div>
          <span className="text-xs font-medium tracking-wide text-slate-500">bsyahya.com</span>
        </div>
      </header>

      {/* Main light architectural canvas */}
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-medical-800">
            Website Under Construction
          </p>

          <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.15] tracking-tight text-slate-950 sm:text-5xl">
            {profile.fullName},{' '}
            <span className="font-normal text-slate-500">{profile.credentials}</span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
            Our official practice website is currently being prepared and will launch shortly.
            Physician credentials, medical services, and online appointment scheduling will be
            available here soon.
          </p>

          <div className="mt-10 border-t border-slate-200 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Inquiries &amp; Appointments
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-6">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-medical-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-medical-800"
              >
                <Mail className="h-4 w-4" />
                {contact.email}
              </a>

              <span className="inline-flex items-center gap-1 text-sm text-slate-500">
                {contact.clinicName}
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Quiet light footer */}
      <footer className="border-t border-slate-200 bg-slate-50/60">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-2 px-6 py-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.fullName}, {profile.credentials}. All rights
            reserved.
          </p>
          <p>bsyahya.com</p>
        </div>
      </footer>
    </div>
  );
}
