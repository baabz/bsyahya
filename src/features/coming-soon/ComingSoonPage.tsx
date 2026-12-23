import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { LUXURY_EASE } from '@/components/ui/Motion';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useSiteContent } from '@/context/ContentContext';

export function ComingSoonPage() {
  const { content } = useSiteContent();
  const { profile, contact } = content;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-slate-900 transition-colors duration-300 dark:bg-obsidian-950 dark:text-[#F4F2EC]">
      <header className="border-b border-slate-200/80 dark:border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3.5">
            <BrandLogo size="md" />
            <div>
              <p className="font-serif text-xl font-semibold tracking-tight text-slate-950 dark:text-[#F4F2EC]">
                {profile.fullName},{' '}
                <span className="whitespace-nowrap font-normal text-slate-500 dark:text-slate-400">
                  {profile.credentials}
                </span>
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{profile.specialty}</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne-600 dark:text-champagne-400">
            Website Under Construction
          </p>

          <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-[#F4F2EC]">
            {profile.fullName}
            <span className="mt-1.5 block whitespace-nowrap text-2xl font-medium tracking-wide text-slate-500 sm:text-3xl dark:text-slate-400">
              {profile.credentials}
            </span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Our official practice website is currently being prepared and will launch shortly.
            Physician credentials, medical services, and online appointment scheduling will be
            available here soon.
          </p>

          <div className="mt-10 border-t border-slate-200/80 pt-8 dark:border-white/10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
              Inquiries &amp; Appointments
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-6">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-medical-900 px-6 py-3 text-sm font-medium text-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-medical-800 hover:shadow-md dark:bg-champagne-500 dark:text-obsidian-950 dark:hover:bg-champagne-400"
              >
                <Mail className="h-4 w-4" />
                {contact.email}
              </a>

              <span className="inline-flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                {contact.clinicName}
                <ArrowUpRight className="h-3.5 w-3.5 text-champagne-500" />
              </span>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="border-t border-slate-200/80 bg-[#F4F1EA]/70 dark:border-white/10 dark:bg-[#070B0E]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6 text-xs text-slate-500 dark:text-slate-500">
          <p>
            © {new Date().getFullYear()} {profile.fullName}, {profile.credentials}. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
