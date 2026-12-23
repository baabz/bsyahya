import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';
import { buildWhatsAppLink } from '@/services/api';

const navLinks = [
  { label: 'Profile', href: '#profile' },
  { label: 'Services', href: '#services' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Appointments', href: '#appointments' },
];

export function Navbar() {
  const { content } = useSiteContent();
  const [open, setOpen] = useState(false);

  const hasWhatsApp = Boolean(content.contact.whatsappNumber?.trim());
  const whatsappUrl = hasWhatsApp
    ? buildWhatsAppLink(
        content.contact.whatsappNumber,
        `Hello ${content.profile.fullName}, I would like to inquire about a medical consultation.`
      )
    : '';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="block">
          <p className="font-serif text-xl font-semibold tracking-tight text-slate-950">
            {content.profile.fullName}
          </p>
          <p className="text-xs text-slate-500">
            {content.profile.credentials} · {content.profile.specialty}
          </p>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              {link.label}
            </a>
          ))}

          <div className="flex items-center gap-3 border-l border-slate-200 pl-6">
            {hasWhatsApp && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
              >
                WhatsApp
              </a>
            )}
            <a
              href="#appointments"
              className="rounded-lg bg-medical-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-medical-800"
            >
              Book Consultation
            </a>
          </div>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-1.5 text-sm font-medium text-slate-700 hover:text-slate-950"
              >
                {link.label}
              </a>
            ))}
            {hasWhatsApp && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-medium text-slate-700"
              >
                WhatsApp Inquiry
              </a>
            )}
            <Link
              to="/admin"
              onClick={() => setOpen(false)}
              className="pt-2 text-center text-xs text-slate-400 hover:text-slate-600"
            >
              Admin
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
