import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  LogOut,
  Plus,
  Save,
  Shield,
  Stethoscope,
  Trash2,
  User,
} from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';
import {
  checkAdminSession,
  listAppointments,
  loginAdmin,
  logoutAdmin,
  updateAppointmentStatus,
} from '@/services/api';
import type {
  AppointmentRecord,
  AppointmentStatus,
  MedicalService,
  SiteContent,
} from '@/types/content';

type AdminTab = 'profile' | 'services' | 'contact' | 'appointments';

export function AdminDashboardPage() {
  const { content, updateContent } = useSiteContent();
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState<'api' | 'local'>('local');

  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>('profile');
  const [draft, setDraft] = useState<SiteContent>(content);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);

  useEffect(() => {
    setDraft(content);
  }, [content]);

  useEffect(() => {
    void (async () => {
      const session = await checkAdminSession();
      setAuthenticated(session.authenticated);
      setAuthMode(session.mode);
      setAuthChecked(true);
    })();
  }, []);

  useEffect(() => {
    if (authenticated) {
      void listAppointments().then(setAppointments);
    }
  }, [authenticated]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      const res = await loginAdmin(username, password);
      setAuthenticated(res.authenticated);
      setAuthMode(res.mode);
      setPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed.');
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    setAuthenticated(false);
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveMessage(null);
    try {
      const res = await updateContent(draft);
      setSaveMessage(
        res.mode === 'api'
          ? 'Saved to server CMS storage.'
          : 'Saved in local browser preview (deploy api/ on cPanel for live persistence).'
      );
    } finally {
      setSaving(false);
    }
  };

  const addService = () => {
    const next: MedicalService = {
      id: `srv-${Date.now()}`,
      title: 'New Medical Service',
      category: 'Specialist Care',
      description: 'Describe what this consultation or medical procedure covers.',
      duration: '30 mins',
      featured: false,
    };
    setDraft((prev) => ({ ...prev, services: [...prev.services, next] }));
  };

  const removeService = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.id !== id),
    }));
  };

  const handleStatusChange = async (id: string, status: AppointmentStatus) => {
    const next = await updateAppointmentStatus(id, status);
    setAppointments(next);
  };

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
        Checking admin session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-medical-900 text-white">
              <Shield className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-serif text-xl font-bold text-medical-950">Admin CMS Login</h1>
              <p className="text-xs text-slate-500">bsyahya.com Content & Appointments</p>
            </div>
          </div>

          {authError && (
            <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">Username</span>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-medical-700"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-slate-700">Password</span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-medical-700"
              />
            </label>

            <button
              type="submit"
              className="w-full rounded-xl bg-medical-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-medical-800"
            >
              Sign In to Dashboard
            </button>
          </form>

          {import.meta.env.DEV && (
            <p className="mt-4 rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
              Local dev preview credentials (when PHP API isn&apos;t running):{' '}
              <code className="font-semibold text-slate-800">admin</code> /{' '}
              <code className="font-semibold text-slate-800">dev-preview</code>
            </p>
          )}

          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-medical-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Public Website
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-medical-900 text-white">
              <Stethoscope className="h-4 w-4" />
            </span>
            <div>
              <h1 className="font-serif text-lg font-bold text-medical-950">
                bsyahya.com Admin CMS
              </h1>
              <p className="text-xs text-slate-500">
                Storage mode: {authMode === 'api' ? 'Live PHP API (cPanel)' : 'Local Preview'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'profile', label: 'Doctor Profile', icon: User },
                { id: 'services', label: 'Medical Services', icon: Stethoscope },
                { id: 'contact', label: 'Clinic & WhatsApp', icon: Shield },
                { id: 'appointments', label: `Appointments (${appointments.length})`, icon: Calendar },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    activeTab === tab.id
                      ? 'bg-medical-900 text-white shadow-xs'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeTab !== 'appointments' && (
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : 'Publish Changes'}
            </button>
          )}
        </div>

        {saveMessage && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {saveMessage}
          </div>
        )}

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          {activeTab === 'profile' && (
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Full Name</span>
                <input
                  type="text"
                  value={draft.profile.fullName}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      profile: { ...p.profile, fullName: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Credentials</span>
                <input
                  type="text"
                  value={draft.profile.credentials}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      profile: { ...p.profile, credentials: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Specialty</span>
                <input
                  type="text"
                  value={draft.profile.specialty}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      profile: { ...p.profile, specialty: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Portrait Image Path / URL</span>
                <input
                  type="text"
                  placeholder="/images/doctor-portrait.jpg"
                  value={draft.profile.portraitUrl}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      profile: { ...p.profile, portraitUrl: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="text-xs font-semibold text-slate-700">Hero Tagline</span>
                <input
                  type="text"
                  value={draft.profile.tagline}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      profile: { ...p.profile, tagline: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="text-xs font-semibold text-slate-700">Full Biography</span>
                <textarea
                  rows={4}
                  value={draft.profile.fullBio}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      profile: { ...p.profile, fullBio: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </label>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-800">Manage Medical Services</h2>
                <button
                  type="button"
                  onClick={addService}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-medical-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-medical-800"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Service
                </button>
              </div>

              {draft.services.map((srv, idx) => (
                <div
                  key={srv.id}
                  className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2"
                >
                  <input
                    type="text"
                    value={srv.title}
                    onChange={(e) =>
                      setDraft((p) => {
                        const services = [...p.services];
                        services[idx] = { ...services[idx], title: e.target.value };
                        return { ...p, services };
                      })
                    }
                    placeholder="Service Title"
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={srv.category}
                      onChange={(e) =>
                        setDraft((p) => {
                          const services = [...p.services];
                          services[idx] = { ...services[idx], category: e.target.value };
                          return { ...p, services };
                        })
                      }
                      placeholder="Category"
                      className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => removeService(srv.id)}
                      className="rounded-lg border border-rose-200 bg-rose-50 px-3 text-rose-700 hover:bg-rose-100"
                      aria-label="Delete service"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={srv.description}
                    onChange={(e) =>
                      setDraft((p) => {
                        const services = [...p.services];
                        services[idx] = { ...services[idx], description: e.target.value };
                        return { ...p, services };
                      })
                    }
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm sm:col-span-2"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Clinic Name</span>
                <input
                  type="text"
                  value={draft.contact.clinicName}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      contact: { ...p.contact, clinicName: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Official Email</span>
                <input
                  type="email"
                  value={draft.contact.email}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      contact: { ...p.contact, email: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Display Phone</span>
                <input
                  type="text"
                  value={draft.contact.phone}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      contact: { ...p.contact, phone: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">
                  WhatsApp Number (digits with country code)
                </span>
                <input
                  type="text"
                  value={draft.contact.whatsappNumber}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      contact: { ...p.contact, whatsappNumber: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="text-xs font-semibold text-slate-700">Clinic Address</span>
                <input
                  type="text"
                  value={draft.contact.address}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      contact: { ...p.contact, address: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </label>
            </div>
          )}

          {activeTab === 'appointments' && (
            <div className="space-y-4">
              {appointments.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  No appointment requests yet. Submissions from the booking form will appear here.
                </p>
              ) : (
                appointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-semibold text-slate-900">
                        {apt.patientName}{' '}
                        <span className="text-xs font-normal text-slate-500">
                          ({apt.consultationType})
                        </span>
                      </p>
                      <p className="text-sm text-medical-700">{apt.serviceTitle}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        {apt.preferredDate} at {apt.preferredTime} • {apt.phone} • {apt.email}
                      </p>
                      {apt.notes && <p className="mt-1 text-xs text-slate-600">{apt.notes}</p>}
                    </div>

                    <select
                      value={apt.status}
                      onChange={(e) =>
                        void handleStatusChange(apt.id, e.target.value as AppointmentStatus)
                      }
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold capitalize"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
