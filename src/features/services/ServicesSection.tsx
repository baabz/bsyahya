import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';

export function ServicesSection() {
  const {
    content: { services },
  } = useSiteContent();

  return (
    <section id="services" className="border-b border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-medical-800">
            Clinical Services
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-slate-950 sm:text-4xl">
            Areas of Practice &amp; Consultations
          </h2>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="flex flex-col justify-between border-t border-slate-200 pt-6"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold uppercase tracking-wider text-medical-800">
                    {String(index + 1).padStart(2, '0')} · {service.category}
                  </span>
                  {service.duration && <span>{service.duration}</span>}
                </div>

                <h3 className="mt-3 font-serif text-xl font-semibold text-slate-950">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
              </div>

              <div className="mt-5">
                <a
                  href="#appointments"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-medical-900 transition hover:text-medical-700"
                >
                  Request consultation
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
