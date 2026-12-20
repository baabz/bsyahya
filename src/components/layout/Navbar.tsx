import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Menu, MessageCircle, Stethoscope, X } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';
import { buildWhatsAppLink } from '@/services/api';

const navLinks = [
  { label: 'Profile', href: '#profile' },
  { label: 'Services', href: '#services' },
  { label: 'Book Appointment', href: '#appointments' },
];

export function Navbar() {
  const { content } = useSiteContent();
  const [open, setOpen] = useState(false);

  const whatsappUrl = buildWhatsAppLink(
    content.contact.whatsappNumber,
    `Hello ${content.profile.fullName}, I would like to inquire about a medical consultation.`
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-medical-900 text-white shadow-sm">
            <Stethoscope className="h-5 w-5" />
          </span>
          <div>
            <p className="font-serif text-lg font-bold leading-tight text-medical-950">
              {content.profile.fullName}
            </p>
            <p className="text-xs font-medium text-slate-500">
              {content.profile.credentials} • {content.profile.specialty}
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-medical-800"
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-2.5 pl-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-sm font-medium text-emerald-800 transition hover:bg-emerald-100"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href="#appointments"
              className="inline-flex items-center gap-1.5 rounded-lg bg-medical-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-medical-800"
            >
              <Calendar className="h-4 w-4" />
              Book Visit
            </a>
          </div>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            <Link
              to="/admin"
              onClick={() => setOpen(false)}
              className="text-center text-xs font-medium text-slate-400 hover:text-slate-600"
            >
              Admin CMS
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
