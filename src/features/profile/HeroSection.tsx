import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';
import { buildWhatsAppLink } from '@/services/api';

export function HeroSection() {
  const { content } = useSiteContent();
  const { profile, contact } = content;

  const hasWhatsApp = Boolean(contact.whatsappNumber?.trim());
  const whatsappUrl = hasWhatsApp
    ? buildWhatsAppLink(
        contact.whatsappNumber,
        `Hello ${profile.fullName}, I would like to book a consultation.`
      )
    : '';

  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-medical-800">
            {profile.specialty}
          </p>

          <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.15] tracking-tight text-slate-950 sm:text-5xl">
            {profile.fullName},{' '}
            <span className="font-normal text-slate-500">{profile.credentials}</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-700">{profile.tagline}</p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500">{profile.shortBio}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#appointments"
              className="inline-flex items-center gap-2 rounded-lg bg-medical-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-medical-800"
            >
              Request an Appointment
              <ArrowRight className="h-4 w-4" />
            </a>
            {hasWhatsApp ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
              >
                Message on WhatsApp
              </a>
            ) : (
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
              >
                {contact.email}
              </a>
            )}
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-slate-200 pt-6">
            <div>
              <dt className="text-xs text-slate-500">Clinical Practice</dt>
              <dd className="mt-1 font-serif text-2xl font-semibold text-slate-950">
                {profile.yearsExperience}+ yrs
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Consultations</dt>
              <dd className="mt-1 font-serif text-2xl font-semibold text-slate-950">
                In-Person
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Follow-Up</dt>
              <dd className="mt-1 font-serif text-2xl font-semibold text-slate-950">
                Telemedicine
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="mx-auto max-w-sm">
            {profile.portraitUrl ? (
              <img
                src={profile.portraitUrl}
                alt={profile.fullName}
                className="aspect-[4/5] w-full rounded-xl border border-slate-200 object-cover"
              />
            ) : (
              <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
                <p className="font-serif text-lg font-medium text-slate-800">
                  Physician Photograph
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  Upload a professional portrait in the Admin CMS or place it in{' '}
                  <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-slate-700">
                    public/images/
                  </code>
                </p>
              </div>
            )}
            <p className="mt-3 text-xs leading-relaxed text-slate-500">{profile.licenseNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
