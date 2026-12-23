import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useSiteContent } from '@/context/ContentContext';
import { buildWhatsAppLink } from '@/services/api';

const navLinks = [
  { label: 'Profile', href: '#profile' },
  { label: 'Services', href: '#services' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const { content } = useSiteContent();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hasWhatsApp = Boolean(content.contact.whatsappNumber?.trim());
  const whatsappUrl = hasWhatsApp
    ? buildWhatsAppLink(
        content.contact.whatsappNumber,
        `Hello ${content.profile.fullName}, I would like to inquire about a medical consultation.`
      )
    : '';

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-[#FAF9F6]/85 shadow-[0_8px_30px_rgba(15,23,26,0.04)] backdrop-blur-xl dark:border-white/10 dark:bg-obsidian-950/85 dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'border-b border-transparent bg-[#FAF9F6]/70 backdrop-blur-md dark:bg-obsidian-950/70'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="group flex items-center gap-3.5">
          <BrandLogo
            size="md"
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div>
            <p className="font-serif text-xl font-semibold tracking-tight text-slate-950 transition-colors group-hover:text-medical-800 sm:text-2xl dark:text-[#F4F2EC] dark:group-hover:text-champagne-400">
              {content.profile.fullName}
            </p>
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
              {content.profile.credentials} · Surgery &amp; Urology
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-champagne-500 after:transition-transform after:duration-300 hover:after:scale-x-100 dark:text-slate-300 dark:hover:text-white dark:after:bg-champagne-400"
            >
              {link.label}
            </a>
          ))}

          <div className="flex items-center gap-3 border-l border-slate-200/90 pl-5 dark:border-white/10">
            <ThemeToggle />

            {hasWhatsApp && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold tracking-wide text-slate-700 transition hover:border-slate-400 hover:bg-white dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/5"
              >
                WhatsApp
              </a>
            )}

            <a
              href="#appointments"
              className="rounded-full bg-medical-900 px-5 py-2.5 text-xs font-semibold tracking-wide text-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-medical-800 hover:shadow-md dark:bg-champagne-500 dark:text-obsidian-950 dark:hover:bg-champagne-400"
            >
              Book Consultation
            </a>
          </div>
        </nav>

        <div className="flex items-center gap-2.5 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-full border border-slate-200 p-2 text-slate-700 hover:bg-white dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-slate-200/80 bg-[#FAF9F6] md:hidden dark:border-white/10 dark:bg-obsidian-950"
          >
            <div className="flex flex-col gap-2 px-6 py-5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-2 text-sm font-medium text-slate-700 hover:text-medical-900 dark:text-slate-200 dark:hover:text-champagne-400"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#appointments"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-medical-900 px-5 py-3 text-center text-xs font-semibold tracking-wide text-white dark:bg-champagne-500 dark:text-obsidian-950"
              >
                Book Consultation
              </a>
              {hasWhatsApp && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-slate-300 px-5 py-2.5 text-center text-xs font-semibold text-slate-700 dark:border-white/15 dark:text-slate-200"
                >
                  WhatsApp Inquiry
                </a>
              )}
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="pt-2 text-center text-xs text-slate-400 hover:text-slate-600 dark:text-slate-500"
              >
                Admin
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
