import { useSiteContent } from '@/context/ContentContext';

export function ProfileSection() {
  const {
    content: { profile },
  } = useSiteContent();

  return (
    <section id="profile" className="border-b border-slate-200 bg-slate-50/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-medical-800">
            Physician Profile
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-slate-950 sm:text-4xl">
            Biography &amp; Clinical Background
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{profile.fullBio}</p>

          {profile.languages && profile.languages.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className="font-semibold uppercase tracking-wider text-slate-400">
                Languages:
              </span>
              <span>{profile.languages.join(' · ')}</span>
            </div>
          )}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-8">
            <h3 className="font-serif text-xl font-semibold text-slate-950">
              Education &amp; Qualifications
            </h3>

            <div className="mt-6 divide-y divide-slate-100">
              {profile.qualifications.map((item) => (
                <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-medical-800">
                    {item.year}
                  </p>
                  <h4 className="mt-1 text-base font-semibold text-slate-900">{item.degree}</h4>
                  <p className="text-sm text-slate-600">{item.institution}</p>
                  {item.details && <p className="mt-1 text-xs text-slate-500">{item.details}</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-8">
            <h3 className="font-serif text-xl font-semibold text-slate-950">
              Clinical Experience
            </h3>

            <div className="mt-6 divide-y divide-slate-100">
              {profile.experience.map((exp) => (
                <div key={exp.id} className="py-4 first:pt-0 last:pb-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {exp.period}
                  </p>
                  <h4 className="mt-1 text-base font-semibold text-slate-900">{exp.role}</h4>
                  <p className="text-sm font-medium text-medical-800">{exp.organization}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{exp.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
