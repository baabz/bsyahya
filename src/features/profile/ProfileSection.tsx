import { BriefcaseMedical, GraduationCap } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';

export function ProfileSection() {
  const {
    content: { profile },
  } = useSiteContent();

  return (
    <section id="profile" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-medical-700">
            Physician Profile
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-medical-950 sm:text-4xl">
            About {profile.fullName}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{profile.fullBio}</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-medical-50 text-medical-700">
                <GraduationCap className="h-5 w-5" />
              </span>
              <h3 className="font-serif text-xl font-bold text-medical-950">
                Education & Qualifications
              </h3>
            </div>

            <div className="mt-6 space-y-5">
              {profile.qualifications.map((item) => (
                <div key={item.id} className="border-l-2 border-medical-600 pl-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-medical-700">
                    {item.year}
                  </span>
                  <h4 className="mt-0.5 text-base font-semibold text-slate-900">{item.degree}</h4>
                  <p className="text-sm font-medium text-slate-600">{item.institution}</p>
                  {item.details && <p className="mt-1 text-xs text-slate-500">{item.details}</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-medical-50 text-medical-700">
                <BriefcaseMedical className="h-5 w-5" />
              </span>
              <h3 className="font-serif text-xl font-bold text-medical-950">Clinical Experience</h3>
            </div>

            <div className="mt-6 space-y-5">
              {profile.experience.map((exp) => (
                <div key={exp.id} className="border-l-2 border-slate-300 pl-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {exp.period}
                  </span>
                  <h4 className="mt-0.5 text-base font-semibold text-slate-900">{exp.role}</h4>
                  <p className="text-sm font-medium text-medical-700">{exp.organization}</p>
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
