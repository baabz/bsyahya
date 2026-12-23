import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Motion';
import { useSiteContent } from '@/context/ContentContext';

interface ServicesSectionProps {
  onSelectService?: (serviceId: string) => void;
}

const consultationSteps = [
  {
    step: '01',
    title: 'Submit Clinical Inquiry',
    text: 'Select your area of concern and preferred timeframe using the private request form below.',
  },
  {
    step: '02',
    title: 'Review & Confirmation',
    text: 'Your inquiry is reviewed and confirmed via email with preparation details and scheduling.',
  },
  {
    step: '03',
    title: 'Dedicated Consultation',
    text: 'Meet in person or via structured telemedicine follow-up with clear next clinical steps.',
  },
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const {
    content: { services },
  } = useSiteContent();

  const handleChoose = (serviceId: string) => {
    onSelectService?.(serviceId);
    const el = document.getElementById('appointments');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      className="border-b border-slate-200/80 bg-[#FAF9F6] py-20 transition-colors duration-300 sm:py-28 dark:border-white/10 dark:bg-obsidian-950"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-champagne-500 dark:bg-champagne-400" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-600 dark:text-champagne-400">
                  Clinical Focus
                </p>
              </div>
              <h2 className="mt-4 font-serif text-4xl font-semibold text-slate-950 sm:text-5xl dark:text-[#F4F2EC]">
                Areas of Practice &amp; Consultations
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Select any area below to pre-fill your consultation inquiry.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.06}>
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-champagne-500/60 hover:shadow-[0_18px_45px_rgba(15,23,26,0.06)] dark:border-white/10 dark:bg-obsidian-900 dark:hover:border-champagne-400/50 dark:hover:shadow-[0_18px_45px_rgba(0,0,0,0.4)]">
                {/* Subtle luxury top hairline reveal on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-medical-900 via-champagne-500 to-transparent transition-transform duration-500 group-hover:scale-x-100 dark:from-champagne-400 dark:via-medical-600"
                />

                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold uppercase tracking-[0.16em] text-champagne-600 dark:text-champagne-400">
                      {String(index + 1).padStart(2, '0')} · {service.category}
                    </span>
                    {service.duration && (
                      <span className="text-slate-400 dark:text-slate-500">{service.duration}</span>
                    )}
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold text-slate-950 transition-colors group-hover:text-medical-900 dark:text-[#F4F2EC] dark:group-hover:text-champagne-400">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-slate-100 pt-5 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => handleChoose(service.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-medical-900 transition-colors group-hover:text-champagne-600 dark:text-slate-200 dark:group-hover:text-champagne-400"
                  >
                    Inquire about this service
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Architectural 3-Step Patient Journey */}
        <Reveal delay={0.12} className="mt-16">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-8 sm:p-10 dark:border-white/10 dark:bg-obsidian-900">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
              How Consultations Work
            </p>
            <div className="mt-6 grid gap-8 md:grid-cols-3">
              {consultationSteps.map((item) => (
                <div key={item.step} className="border-t border-slate-200/80 pt-5 dark:border-white/10">
                  <span className="font-serif text-2xl font-semibold text-champagne-600 dark:text-champagne-400">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-slate-950 dark:text-[#F4F2EC]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
