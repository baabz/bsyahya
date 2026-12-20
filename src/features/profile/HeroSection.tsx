import { Award, Calendar, MessageCircle, ShieldCheck, Stethoscope } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';
import { buildWhatsAppLink } from '@/services/api';

export function HeroSection() {
  const { content } = useSiteContent();
  const { profile, contact } = content;

  const whatsappUrl = buildWhatsAppLink(
    contact.whatsappNumber,
    `Hello ${profile.fullName}, I would like to book an appointment.`
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-medical-950 via-medical-900 to-medical-800 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium tracking-wide text-medical-100">
            <ShieldCheck className="h-3.5 w-3.5" />
            {profile.specialty}
          </span>

          <h1 className="mt-5 font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {profile.fullName}, <span className="text-medical-100">{profile.credentials}</span>
          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-200">{profile.tagline}</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
            {profile.shortBio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#appointments"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-medical-950 shadow-sm transition hover:bg-medical-50"
            >
              <Calendar className="h-4 w-4" />
              Request an Appointment
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-100 transition hover:bg-emerald-500/25"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Consultation
            </a>
          </div>

          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6">
            <div>
              <p className="text-2xl font-bold text-white">{profile.yearsExperience}+</p>
              <p className="text-xs text-slate-300">Years Clinical Experience</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{content.services.length}</p>
              <p className="text-xs text-slate-300">Core Medical Services</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">In-Person</p>
              <p className="text-xs text-slate-300">& Telemedicine Care</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur">
            {profile.portraitUrl ? (
              <img
                src={profile.portraitUrl}
                alt={profile.fullName}
                className="aspect-[4/5] w-full rounded-2xl object-cover shadow-lg"
              />
            ) : (
              <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-white/25 bg-medical-950/50 p-6 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-medical-100">
                  <Stethoscope className="h-8 w-8" />
                </span>
                <p className="mt-4 font-serif text-lg font-semibold text-white">
                  Doctor Portrait Placeholder
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Add a portrait URL in the Admin CMS or place an image in{' '}
                  <code className="rounded bg-white/10 px-1 py-0.5">public/images/</code>
                </p>
              </div>
            )}

            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-medical-950/70 p-3.5">
              <Award className="h-5 w-5 shrink-0 text-medical-100" />
              <p className="text-xs leading-snug text-slate-200">{profile.licenseNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
