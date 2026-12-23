import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';
import { buildWhatsAppLink, submitAppointment } from '@/services/api';

export function AppointmentSection() {
  const { content } = useSiteContent();
  const { services, contact, profile } = content;

  const [patientName, setPatientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceId, setServiceId] = useState(services[0]?.id ?? '');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('10:00');
  const [consultationType, setConsultationType] = useState<'in-person' | 'telemedicine'>('in-person');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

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

  return (
    <section id="appointments" className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-medical-800">
            Appointments &amp; Inquiries
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-slate-950 sm:text-4xl">
            Schedule a Consultation
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Submit an appointment request or clinical inquiry below. Our practice will follow up via
            email to confirm availability.
          </p>

          <div className="mt-8 space-y-6 border-t border-slate-200 pt-6 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Primary Institution
              </p>
              <p className="mt-1 font-medium text-slate-900">{contact.clinicName}</p>
              <p className="text-slate-600">{contact.address}</p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Direct Contact
              </p>
              {contact.phone && <p className="mt-1 text-slate-800">{contact.phone}</p>}
              <p className="mt-1 text-slate-700">
                <a
                  href={`mailto:${contact.email}`}
                  className="underline decoration-slate-300 underline-offset-4 hover:text-medical-900"
                >
                  {contact.email}
                </a>
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Consultation Schedule
              </p>
              <div className="mt-2 space-y-1.5">
                {contact.hours.map((slot) => (
                  <div key={slot.days} className="flex justify-between gap-2">
                    <span className="text-slate-500">{slot.days}</span>
                    <span className="font-medium text-slate-800">{slot.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {hasWhatsApp && (
              <a
                href={whatsappQuickUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
              >
                Inquire via WhatsApp
              </a>
            )}

            <p className="border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500">
              <strong className="font-semibold text-slate-700">Medical Emergency Notice:</strong>{' '}
              This website is for non-urgent inquiries only. In a medical or surgical emergency,
              please go immediately to the nearest hospital emergency department.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
          >
            <h3 className="font-serif text-xl font-semibold text-slate-950">
              Appointment Request
            </h3>

            {confirmation && (
              <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <p>{confirmation}</p>
              </div>
            )}

            {error && (
              <div className="mt-5 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
                {error}
              </div>
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium text-slate-700">Patient Full Name *</span>
                <input
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Enter full name"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-medical-800 focus:ring-2 focus:ring-medical-100"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-700">Phone / WhatsApp *</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 ..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-medical-800 focus:ring-2 focus:ring-medical-100"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-700">Email Address *</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="patient@example.com"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-medical-800 focus:ring-2 focus:ring-medical-100"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-700">Service</span>
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-medical-800 focus:ring-2 focus:ring-medical-100"
                >
                  {services.map((srv) => (
                    <option key={srv.id} value={srv.id}>
                      {srv.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-700">Preferred Date *</span>
                <input
                  type="date"
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-medical-800 focus:ring-2 focus:ring-medical-100"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-700">Preferred Time</span>
                <input
                  type="time"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-medical-800 focus:ring-2 focus:ring-medical-100"
                />
              </label>
            </div>

            <div className="mt-4">
              <span className="text-xs font-medium text-slate-700">Consultation Type</span>
              <div className="mt-1.5 flex gap-3">
                {(['in-person', 'telemedicine'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setConsultationType(type)}
                    className={`rounded-lg border px-4 py-2 text-xs font-medium transition ${
                      consultationType === type
                        ? 'border-medical-900 bg-medical-50 text-medical-950'
                        : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {type === 'in-person' ? 'In-Person Visit' : 'Telemedicine'}
                  </button>
                ))}
              </div>
            </div>

            <label className="mt-4 block">
              <span className="text-xs font-medium text-slate-700">
                Brief Reason for Visit (Optional)
              </span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Briefly describe the reason for your inquiry."
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-medical-800 focus:ring-2 focus:ring-medical-100"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full rounded-lg bg-medical-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-medical-800 disabled:opacity-60"
            >
              {submitting ? 'Submitting...' : 'Submit Appointment Request'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
