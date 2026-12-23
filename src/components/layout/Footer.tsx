import { Link } from 'react-router-dom';
import { useSiteContent } from '@/context/ContentContext';

export function Footer() {
  const { content } = useSiteContent();

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <h3 className="font-serif text-lg font-semibold text-slate-950">
            {content.profile.fullName}, {content.profile.credentials}
          </h3>
          <p className="mt-1.5 text-sm text-slate-500">{content.profile.specialty}</p>
          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            {content.profile.licenseNote}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            Practice Contact
          </h4>
          <ul className="mt-3.5 space-y-2 text-sm text-slate-700">
            <li>{content.contact.address}</li>
            {content.contact.phone && <li>{content.contact.phone}</li>}
            <li>
              <a
                href={`mailto:${content.contact.email}`}
                className="underline decoration-slate-300 underline-offset-4 hover:text-medical-900"
              >
                {content.contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            Consultation Hours
          </h4>
          <ul className="mt-3.5 space-y-2 text-sm">
            {content.contact.hours.map((slot) => (
              <li
                key={slot.days}
                className="flex justify-between gap-4 border-b border-slate-100 pb-1.5"
              >
                <span className="text-slate-500">{slot.days}</span>
                <span className="font-medium text-slate-800">{slot.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200 bg-slate-50/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {content.profile.fullName}, {content.profile.credentials}.
            All rights reserved.
          </p>
          <Link to="/admin" className="text-slate-400 transition hover:text-slate-700">
            Admin CMS
          </Link>
        </div>
      </div>
    </footer>
  );
}
