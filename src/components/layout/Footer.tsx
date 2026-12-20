import { Link } from 'react-router-dom';
import { Lock, Mail, MapPin, Phone } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';

export function Footer() {
  const { content } = useSiteContent();

  return (
    <footer className="border-t border-slate-200 bg-medical-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <h3 className="font-serif text-xl font-bold text-white">
            {content.profile.fullName}, {content.profile.credentials}
          </h3>
          <p className="mt-2 text-sm text-slate-400">{content.profile.specialty}</p>
          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            {content.profile.licenseNote}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Clinic Contact</h4>
          <ul className="mt-3 space-y-2.5 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-medical-600" />
              <span>{content.contact.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-medical-600" />
              <span>{content.contact.phone}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-medical-600" />
              <span>{content.contact.email}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
            Consultation Hours
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            {content.contact.hours.map((slot) => (
              <li key={slot.days} className="flex justify-between gap-4 border-b border-white/10 pb-1.5">
                <span className="text-slate-400">{slot.days}</span>
                <span className="font-medium text-white">{slot.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {content.contact.clinicName} (bsyahya.com). All rights reserved.
          </p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-slate-400 transition hover:text-white"
          >
            <Lock className="h-3.5 w-3.5" />
            Admin Dashboard
          </Link>
        </div>
      </div>
    </footer>
  );
}
