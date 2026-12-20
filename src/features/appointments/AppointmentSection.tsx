import { useState, type FormEvent } from 'react';
import { CalendarCheck, CheckCircle2, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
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
          ? 'Your appointment request has been sent to the clinic. We will confirm shortly.'
          : 'Appointment request recorded in local preview mode. Once deployed to cPanel, this also emails the clinic.'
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

  const whatsappQuickUrl = buildWhatsAppLink(
    contact.whatsappNumber,
    `Hello ${profile.fullName}, I would like to request a ${consultationType} appointment${
      selectedService ? ` for ${selectedService.title}` : ''
    }.`
  );

  return (
    <section id="appointments" className="py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-medical-700">
            Appointments & Direct Contact
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-medical-950 sm:text-4xl">
            Book a Consultation
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Submit an appointment request online or message the clinic directly on WhatsApp for
            prompt scheduling assistance.
          </p>

          <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-medical-700" />
              <div>
                <p className="text-sm font-semibold text-slate-900">{contact.clinicName}</p>
                <p className="text-sm text-slate-600">{contact.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-medical-700" />
              <span className="text-sm text-slate-700">{contact.phone}</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-medical-700" />
              <div className="w-full space-y-1 text-sm">
                {contact.hours.map((slot) => (
                  <div key={slot.days} className="flex justify-between gap-2">
                    <span className="text-slate-500">{slot.days}</span>
                    <span className="font-medium text-slate-800">{slot.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={whatsappQuickUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Book Quickly via WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
          >
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
              <CalendarCheck className="h-5 w-5 text-medical-700" />
              <h3 className="font-serif text-xl font-bold text-medical-950">
                Appointment Request Form
              </h3>
            </div>

            {confirmation && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <p>{confirmation}</p>
              </div>
            )}

            {error && (
              <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
                {error}
              </div>
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Patient Full Name *</span>
                <input
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Enter full name"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-medical-700 focus:ring-2 focus:ring-medical-100"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Phone / WhatsApp *</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 ..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-medical-700 focus:ring-2 focus:ring-medical-100"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Email Address *</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="patient@example.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-medical-700 focus:ring-2 focus:ring-medical-100"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Medical Service</span>
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-medical-700 focus:ring-2 focus:ring-medical-100"
                >
                  {services.map((srv) => (
                    <option key={srv.id} value={srv.id}>
                      {srv.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Preferred Date *</span>
                <input
                  type="date"
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-medical-700 focus:ring-2 focus:ring-medical-100"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Preferred Time</span>
                <input
                  type="time"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-medical-700 focus:ring-2 focus:ring-medical-100"
                />
              </label>
            </div>

            <div className="mt-4">
              <span className="text-xs font-semibold text-slate-700">Consultation Format</span>
              <div className="mt-1.5 flex gap-3">
                {(['in-person', 'telemedicine'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setConsultationType(type)}
                    className={`rounded-xl border px-4 py-2 text-xs font-semibold capitalize transition ${
                      consultationType === type
                        ? 'border-medical-700 bg-medical-50 text-medical-900'
                        : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {type === 'in-person' ? 'In-Person Visit' : 'Telemedicine / Online'}
                  </button>
                ))}
              </div>
            </div>

            <label className="mt-4 block">
              <span className="text-xs font-semibold text-slate-700">
                Brief Reason for Visit (Optional)
              </span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share any brief context (avoid sensitive records in initial inquiry)."
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-medical-700 focus:ring-2 focus:ring-medical-100"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full rounded-xl bg-medical-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-medical-800 disabled:opacity-60"
            >
              {submitting ? 'Submitting Request...' : 'Submit Appointment Request'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
