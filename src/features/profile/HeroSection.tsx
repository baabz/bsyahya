import { motion } from 'framer-motion';
import { ArrowRight, Mail, ShieldCheck } from 'lucide-react';
import { LUXURY_EASE } from '@/components/ui/Motion';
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
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-[#FAF9F6] transition-colors duration-300 dark:border-white/10 dark:bg-obsidian-950">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-8 bg-champagne-500 dark:bg-champagne-400" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-600 dark:text-champagne-400">
              {profile.specialty}
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: LUXURY_EASE }}
            className="mt-5 font-serif text-5xl font-semibold leading-[1.06] tracking-tight text-slate-950 sm:text-6xl dark:text-[#F4F2EC]"
          >
            {profile.fullName}
            <span className="mt-2 block whitespace-nowrap text-2xl font-medium tracking-wide text-slate-500 sm:text-3xl dark:text-slate-400">
              {profile.credentials}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: LUXURY_EASE }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-700 dark:text-slate-300"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: LUXURY_EASE }}
            className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400"
          >
            {profile.shortBio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: LUXURY_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#appointments"
              className="group inline-flex items-center gap-2.5 rounded-full bg-medical-900 px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-medical-800 hover:shadow-lg dark:bg-champagne-500 dark:text-obsidian-950 dark:hover:bg-champagne-400"
            >
              Request a Consultation
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            {hasWhatsApp ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-medium text-slate-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne-500/70 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-champagne-400/50 dark:hover:bg-white/10"
              >
                WhatsApp Inquiry
              </a>
            ) : (
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-medium text-slate-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne-500/70 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-champagne-400/50 dark:hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-champagne-600 dark:text-champagne-400" />
                {contact.email}
              </a>
            )}
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38, ease: LUXURY_EASE }}
            className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-slate-200/90 pt-7 dark:border-white/10"
          >
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
                Experience
              </dt>
              <dd className="mt-1.5 font-serif text-3xl font-semibold text-slate-950 dark:text-[#F4F2EC]">
                {profile.yearsExperience}+ yrs
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
                Surgical College
              </dt>
              <dd className="mt-1.5 font-serif text-3xl font-semibold text-slate-950 dark:text-[#F4F2EC]">
                MWACS
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
                Languages
              </dt>
              <dd className="mt-1.5 font-serif text-3xl font-semibold text-slate-950 dark:text-[#F4F2EC]">
                {profile.languages?.length ?? 4} Spoken
              </dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: LUXURY_EASE }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-sm">
            {/* Subtle luxury offset architectural frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 translate-x-2 translate-y-2 rounded-2xl border border-champagne-500/35 dark:border-champagne-400/25"
            />

            <div className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_rgba(15,23,26,0.08)] dark:border-white/10 dark:bg-obsidian-900 dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              {profile.portraitUrl ? (
                <img
                  src={profile.portraitUrl}
                  alt={profile.fullName}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-slate-100 p-8 text-center dark:bg-obsidian-800">
                  <p className="font-serif text-xl font-medium text-slate-800 dark:text-slate-200">
                    Physician Portrait
                  </p>
                </div>
              )}

              <div className="border-t border-slate-200/80 bg-white/95 px-5 py-4 backdrop-blur-md dark:border-white/10 dark:bg-obsidian-900/95">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-champagne-600 dark:text-champagne-400" />
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {profile.licenseNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
