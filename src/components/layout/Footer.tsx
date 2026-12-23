import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useSiteContent } from '@/context/ContentContext';

export function Footer() {
  const { content } = useSiteContent();

  return (
    <footer className="border-t border-slate-200/80 bg-[#F4F1EA] text-slate-600 transition-colors duration-300 dark:border-white/10 dark:bg-[#070B0E] dark:text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3.5">
            <BrandLogo size="md" />
            <div>
              <h3 className="font-serif text-2xl font-semibold text-slate-950 dark:text-[#F4F2EC]">
                {content.profile.fullName}
              </h3>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-champagne-600 dark:text-champagne-400">
                {content.profile.credentials} · {content.profile.specialty}
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            {content.profile.licenseNote}
          </p>
        </div>

        <div className="md:col-span-4">
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
            Practice Contact
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
            <li className="leading-relaxed">{content.contact.address}</li>
            {content.contact.phone && <li>{content.contact.phone}</li>}
            <li>
              <a
                href={`mailto:${content.contact.email}`}
                className="underline decoration-champagne-500/60 underline-offset-4 transition hover:text-medical-900 dark:hover:text-champagne-400"
              >
                {content.contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
            Navigation
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { label: 'Biography & Credentials', href: '#profile' },
              { label: 'Clinical Services', href: '#services' },
              { label: 'Leadership & Seminars', href: '#leadership' },
              { label: 'Book Consultation', href: '#appointments' },
            ].map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-slate-600 transition hover:text-medical-900 dark:text-slate-400 dark:hover:text-champagne-400"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="h-px w-full luxury-hairline" />

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-slate-500 sm:flex-row dark:text-slate-500">
        <p>
          © {new Date().getFullYear()} {content.profile.fullName}, {content.profile.credentials}.
          All rights reserved.
        </p>
        <Link
          to="/admin"
          className="text-slate-400 transition hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-300"
        >
          Admin CMS
        </Link>
      </div>
    </footer>
  );
}
