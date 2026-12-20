import { ArrowRight, Clock, HeartPulse } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';

export function ServicesSection() {
  const {
    content: { services },
  } = useSiteContent();

  return (
    <section id="services" className="border-y border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-medical-700">
              Clinical Care & Specialties
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-medical-950 sm:text-4xl">
              Medical Services & Consultations
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-500">
            Services and consultation descriptions are dynamically managed from the Admin Dashboard.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-medical-600/40 hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-medical-100 px-3 py-1 text-xs font-semibold text-medical-900">
                    <HeartPulse className="h-3.5 w-3.5" />
                    {service.category}
                  </span>
                  {service.duration && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {service.duration}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-serif text-xl font-bold text-medical-950">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
              </div>

              <div className="mt-6 pt-4">
                <a
                  href="#appointments"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-medical-700 transition group-hover:text-medical-900"
                >
                  Schedule this consultation
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
