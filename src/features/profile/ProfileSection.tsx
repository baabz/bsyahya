import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LUXURY_EASE, Reveal } from '@/components/ui/Motion';
import { useSiteContent } from '@/context/ContentContext';

type ProfileTab = 'experience' | 'education';

export function ProfileSection() {
  const {
    content: { profile },
  } = useSiteContent();

  const [activeTab, setActiveTab] = useState<ProfileTab>('experience');

  return (
    <section
      id="profile"
      className="border-b border-slate-200/80 bg-white py-20 transition-colors duration-300 sm:py-28 dark:border-white/10 dark:bg-obsidian-900"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-champagne-500 dark:bg-champagne-400" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-600 dark:text-champagne-400">
                  Physician Biography
                </p>
              </div>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl dark:text-[#F4F2EC]">
                Clinical Depth &amp; Surgical Training
              </h2>
            </div>

            {profile.languages && profile.languages.length > 0 && (
              <div className="lg:col-span-5 lg:text-right">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                  Consultation Languages
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2 lg:justify-end">
                  {profile.languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full border border-slate-200 bg-[#FAF9F6] px-3.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-obsidian-800 dark:text-slate-300"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <p className="mt-7 max-w-4xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {profile.fullBio}
          </p>
        </Reveal>

        {/* Interactive Tabbed Switcher */}
        <Reveal delay={0.1} className="mt-14">
          <div className="flex flex-wrap gap-8 border-b border-slate-200/90 dark:border-white/10">
            {(
              [
                { id: 'experience', label: 'Clinical & Management Career' },
                { id: 'education', label: 'Qualifications & Certifications' },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-4 text-sm font-semibold tracking-wide transition-colors ${
                    active
                      ? 'text-slate-950 dark:text-[#F4F2EC]'
                      : 'text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-300'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="profile-tab-underline"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-medical-900 dark:bg-champagne-400"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-10 min-h-[340px]">
            <AnimatePresence mode="wait">
              {activeTab === 'experience' ? (
                <motion.div
                  key="experience"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className="grid gap-6 md:grid-cols-2"
                >
                  {profile.experience.map((exp, idx) => (
                    <article
                      key={exp.id}
                      className="group relative rounded-2xl border border-slate-200/80 bg-[#FAF9F6]/70 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne-500/50 hover:bg-white hover:shadow-[0_14px_35px_rgba(15,23,26,0.05)] dark:border-white/10 dark:bg-obsidian-950/60 dark:hover:border-champagne-400/40 dark:hover:bg-obsidian-800/70"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne-600 dark:text-champagne-400">
                          {exp.period}
                        </span>
                        <span className="font-serif text-sm text-slate-300 dark:text-slate-600">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="mt-3 font-serif text-xl font-semibold text-slate-950 dark:text-[#F4F2EC]">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-medical-800 dark:text-slate-300">
                        {exp.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {exp.summary}
                      </p>
                    </article>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="education"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className="divide-y divide-slate-200/80 rounded-2xl border border-slate-200/80 bg-[#FAF9F6]/70 px-7 dark:divide-white/10 dark:border-white/10 dark:bg-obsidian-950/60"
                >
                  {profile.qualifications.map((item) => (
                    <div
                      key={item.id}
                      className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-champagne-600 sm:col-span-3 dark:text-champagne-400">
                        {item.year}
                      </p>
                      <div className="sm:col-span-9">
                        <h3 className="font-serif text-xl font-semibold text-slate-950 dark:text-[#F4F2EC]">
                          {item.degree}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                          {item.institution}
                        </p>
                        {item.details && (
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {item.details}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
