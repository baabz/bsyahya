import { useSiteContent } from '@/context/ContentContext';

export function LeadershipSection() {
  const {
    content: { profile },
  } = useSiteContent();

  const leadership = profile.leadership ?? [];
  const presentations = profile.presentations ?? [];

  if (leadership.length === 0 && presentations.length === 0) {
    return null;
  }

  return (
    <section id="leadership" className="border-b border-slate-200 bg-slate-50/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-medical-800">
            Leadership &amp; Academic Contributions
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-slate-950 sm:text-4xl">
            Medical Advocacy &amp; Clinical Presentations
          </h2>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {leadership.length > 0 && (
            <div className="lg:col-span-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Medical Leadership &amp; Service
              </h3>
              <div className="mt-5 space-y-5">
                {leadership.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-white p-6"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-medical-800">
                      {item.period}
                    </p>
                    <h4 className="mt-1 font-serif text-lg font-semibold text-slate-950">
                      {item.role}
                    </h4>
                    <p className="text-sm font-medium text-slate-700">{item.organization}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {presentations.length > 0 && (
            <div className="lg:col-span-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Selected Clinical Seminars &amp; Reviews
              </h3>
              <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <div className="divide-y divide-slate-100">
                  {presentations.map((pres) => (
                    <div key={pres.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold uppercase tracking-wider text-medical-800">
                          {pres.topic}
                        </span>
                        <span className="text-slate-500">{pres.date}</span>
                      </div>
                      <h4 className="mt-1.5 text-sm font-semibold text-slate-900">{pres.title}</h4>
                      <p className="mt-0.5 text-xs text-slate-500">{pres.venue}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
