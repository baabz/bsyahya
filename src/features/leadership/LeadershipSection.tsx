import { Reveal } from '@/components/ui/Motion';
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
    <section
      id="leadership"
      className="border-b border-slate-200/80 bg-white py-20 transition-colors duration-300 sm:py-28 dark:border-white/10 dark:bg-obsidian-900"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-champagne-500 dark:bg-champagne-400" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-600 dark:text-champagne-400">
                Leadership &amp; Academic Contributions
              </p>
            </div>
            <h2 className="mt-4 font-serif text-4xl font-semibold text-slate-950 sm:text-5xl dark:text-[#F4F2EC]">
              Medical Advocacy &amp; Clinical Seminars
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {leadership.length > 0 && (
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                Institutional &amp; Association Leadership
              </p>
              <div className="mt-5 space-y-5">
                {leadership.map((item, idx) => (
                  <Reveal key={item.id} delay={idx * 0.07}>
                    <article className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6]/80 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne-500/50 hover:bg-white hover:shadow-[0_14px_35px_rgba(15,23,26,0.05)] dark:border-white/10 dark:bg-obsidian-950/60 dark:hover:border-champagne-400/40 dark:hover:bg-obsidian-800/70">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne-600 dark:text-champagne-400">
                        {item.period}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl font-semibold text-slate-950 dark:text-[#F4F2EC]">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-medical-800 dark:text-slate-300">
                        {item.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.summary}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {presentations.length > 0 && (
            <Reveal delay={0.12} className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                Selected Clinical Presentations &amp; Reviews
              </p>
              <div className="mt-5 rounded-2xl border border-slate-200/80 bg-[#FAF9F6]/80 p-7 sm:p-8 dark:border-white/10 dark:bg-obsidian-950/60">
                <div className="divide-y divide-slate-200/80 dark:divide-white/10">
                  {presentations.map((pres) => (
                    <div
                      key={pres.id}
                      className="group py-5 transition-transform duration-300 first:pt-0 last:pb-0 hover:translate-x-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="font-semibold uppercase tracking-[0.14em] text-champagne-600 dark:text-champagne-400">
                          {pres.topic}
                        </span>
                        <span className="text-slate-400 dark:text-slate-500">{pres.date}</span>
                      </div>
                      <h4 className="mt-2 font-serif text-lg font-semibold text-slate-950 transition-colors group-hover:text-medical-800 dark:text-[#F4F2EC] dark:group-hover:text-champagne-400">
                        {pres.title}
                      </h4>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {pres.venue}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
