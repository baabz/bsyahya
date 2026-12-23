import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Reveal } from '@/components/ui/Motion';
import { useSiteContent } from '@/context/ContentContext';
import { buildWhatsAppLink, submitAppointment } from '@/services/api';

interface AppointmentSectionProps {
  selectedServiceId?: string;
}

export function AppointmentSection({ selectedServiceId }: AppointmentSectionProps) {
  const { content } = useSiteContent();
  const { services, contact, profile } = content;

  const [patientName, setPatientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceId, setServiceId] = useState(selectedServiceId || services[0]?.id || '');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('10:00');
  const [consultationType, setConsultationType] = useState<'in-person' | 'telemedicine'>('in-person');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (selectedServiceId) {
      setServiceId(selectedServiceId);
    }
  }, [selectedServiceId]);

  const selectedService = services.find((s) => s.id === serviceId) ?? services[0];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setConfirmation(null);

    try {
      const result = await submitAppointment({
        patientName: patientName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        serviceId: selectedService?.id ?? 'general',
        serviceTitle: selectedService?.title ?? 'Medical Consultation',
        preferredDate,
        preferredTime,
        consultationType,
        notes: notes.trim(),
      });

      setConfirmation(
        result.mode === 'api'
          ? 'Your appointment request has been received. Our practice will confirm shortly.'
          : 'Appointment request recorded in local preview mode.'
      );
      setPatientName('');
      setEmail('');
      setPhone('');
      setPreferredDate('');
      setNotes('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit request.');
    } finally {
      setSubmitting(false);
    }
  };

  const hasWhatsApp = Boolean(contact.whatsappNumber?.trim());
  const whatsappQuickUrl = hasWhatsApp
    ? buildWhatsAppLink(
        contact.whatsappNumber,
        `Hello ${profile.fullName}, I would like to request a ${consultationType} appointment${
          selectedService ? ` for ${selectedService.title}` : ''
        }.`
      )
    : '';

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-slate-300/90 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-medical-800 focus:ring-2 focus:ring-medical-100 dark:border-white/15 dark:bg-obsidian-950 dark:text-slate-100 dark:focus:border-champagne-400 dark:focus:ring-champagne-400/20';

  return (
    <section
      id="appointments"
      className="bg-white py-20 transition-colors duration-300 sm:py-28 dark:bg-obsidian-900"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-champagne-500 dark:bg-champagne-400" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-600 dark:text-champagne-400">
              Appointments &amp; Inquiries
            </p>
          </div>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-slate-950 sm:text-5xl dark:text-[#F4F2EC]">
            Schedule a Consultation
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Submit a private consultation request or professional inquiry. Our practice responds
            promptly via email to coordinate your appointment.
          </p>

          <div className="mt-8 space-y-6 border-t border-slate-200/90 pt-7 text-sm dark:border-white/10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                Primary Institution
              </p>
              <p className="mt-1.5 font-medium text-slate-950 dark:text-[#F4F2EC]">
                {contact.clinicName}
              </p>
              <p className="mt-0.5 text-slate-600 dark:text-slate-400">{contact.address}</p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                Direct Correspondence
              </p>
              {contact.phone && (
                <p className="mt-1.5 text-slate-800 dark:text-slate-200">{contact.phone}</p>
              )}
              <p className="mt-1.5">
                <a
                  href={`mailto:${contact.email}`}
                  className="text-slate-800 underline decoration-champagne-500/70 underline-offset-4 transition hover:text-medical-900 dark:text-slate-200 dark:hover:text-champagne-400"
                >
                  {contact.email}
                </a>
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                Consultation Schedule
              </p>
              <div className="mt-2.5 space-y-2">
                {contact.hours.map((slot) => (
                  <div key={slot.days} className="flex justify-between gap-2 text-xs sm:text-sm">
                    <span className="text-slate-500 dark:text-slate-400">{slot.days}</span>
                    <span className="font-medium text-slate-900 dark:text-slate-200">
                      {slot.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {hasWhatsApp && (
              <a
                href={whatsappQuickUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 transition hover:border-champagne-500 hover:bg-[#FAF9F6] dark:border-white/15 dark:bg-obsidian-950 dark:text-slate-200 dark:hover:border-champagne-400"
              >
                Inquire via WhatsApp
              </a>
            )}

            <p className="border-t border-slate-200/80 pt-5 text-xs leading-relaxed text-slate-500 dark:border-white/10 dark:text-slate-400">
              <strong className="font-semibold text-slate-700 dark:text-slate-200">
                Medical Emergency Notice:
              </strong>{' '}
              This form is for non-urgent inquiries only. In a medical or surgical emergency,
              please proceed immediately to the nearest hospital emergency department.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200/90 bg-[#FAF9F6] p-7 shadow-[0_20px_50px_rgba(15,23,26,0.05)] sm:p-9 dark:border-white/10 dark:bg-obsidian-950/90 dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
          >
            <h3 className="font-serif text-2xl font-semibold text-slate-950 dark:text-[#F4F2EC]">
              Private Appointment Request
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              All inquiries are treated confidentially.
            </p>

            {confirmation && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                <p>{confirmation}</p>
              </div>
            )}

            {error && (
              <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-200">
                {error}
              </div>
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Patient Full Name *
                </span>
                <input
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Enter full name"
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Phone / WhatsApp *
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 ..."
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Email Address *
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="patient@example.com"
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Clinical Service
                </span>
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className={inputClass}
                >
                  {services.map((srv) => (
                    <option key={srv.id} value={srv.id}>
                      {srv.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Preferred Date *
                </span>
                <input
                  type="date"
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Preferred Time
                </span>
                <input
                  type="time"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            <div className="mt-5">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Consultation Format
              </span>
              <div className="mt-2 flex gap-3">
                {(['in-person', 'telemedicine'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setConsultationType(type)}
                    className={`rounded-full border px-5 py-2 text-xs font-semibold transition-all duration-200 ${
                      consultationType === type
                        ? 'border-medical-900 bg-medical-900 text-white dark:border-champagne-500 dark:bg-champagne-500 dark:text-obsidian-950'
                        : 'border-slate-300 bg-white text-slate-600 hover:border-slate-400 dark:border-white/15 dark:bg-obsidian-900 dark:text-slate-300 dark:hover:border-white/30'
                    }`}
                  >
                    {type === 'in-person' ? 'In-Person Visit' : 'Telemedicine'}
                  </button>
                ))}
              </div>
            </div>

            <label className="mt-5 block">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Brief Reason for Inquiry (Optional)
              </span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share brief context (avoid attaching sensitive medical records here)."
                className={inputClass}
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="mt-7 w-full rounded-full bg-medical-900 px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-medical-800 hover:shadow-md disabled:opacity-60 dark:bg-champagne-500 dark:text-obsidian-950 dark:hover:bg-champagne-400"
            >
              {submitting ? 'Submitting Request...' : 'Submit Appointment Request'}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
