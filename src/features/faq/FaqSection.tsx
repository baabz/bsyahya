import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { LUXURY_EASE, Reveal } from '@/components/ui/Motion';

const faqItems = [
  {
    q: 'How do I schedule an in-person or telemedicine consultation?',
    a: 'Use the appointment request form below to select your area of concern, preferred date, and consultation format. Our practice will review your inquiry and follow up via email to confirm scheduling.',
  },
  {
    q: 'What should I bring to a surgical or urological evaluation?',
    a: 'Please bring any prior medical summaries, laboratory results, ultrasound or imaging reports, and a list of current medications so your clinical assessment is thorough and unhurried.',
  },
  {
    q: 'Which languages are supported during consultations?',
    a: 'Consultations and patient explanations can be conducted comfortably in English, Hausa, Fulfulde, and Arabic.',
  },
  {
    q: 'Is this website suitable for urgent medical or surgical emergencies?',
    a: 'No. Online inquiries are strictly for non-urgent appointments, follow-ups, and professional correspondence. For acute pain, severe bleeding, urinary retention, or any emergency, proceed immediately to the nearest hospital emergency department.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-b border-slate-200/80 bg-[#FAF9F6] py-20 transition-colors duration-300 sm:py-28 dark:border-white/10 dark:bg-obsidian-950"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-champagne-500 dark:bg-champagne-400" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-600 dark:text-champagne-400">
              Patient Guidance
            </p>
          </div>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-slate-950 sm:text-5xl dark:text-[#F4F2EC]">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Clear answers to help patients, families, and referring colleagues prepare for a
            consultation.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="divide-y divide-slate-200/90 border-y border-slate-200/90 dark:divide-white/10 dark:border-white/10">
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-serif text-xl font-semibold text-slate-950 dark:text-[#F4F2EC]">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition-transform duration-300 dark:border-white/15 dark:text-slate-300 ${
                        isOpen ? 'rotate-45 border-champagne-500 text-champagne-600 dark:text-champagne-400' : ''
                      }`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: LUXURY_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-10 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
