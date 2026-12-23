import { defaultSiteContent } from '@/data/defaultContent';
import type {
  AppointmentPayload,
  AppointmentRecord,
  AppointmentStatus,
  SiteContent,
} from '@/types/content';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';
const LOCAL_CONTENT_KEY = 'bsyahya_cms_content_v1';
const LOCAL_APPOINTMENTS_KEY = 'bsyahya_cms_appointments_v1';
const LOCAL_AUTH_KEY = 'bsyahya_cms_local_auth';

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${response.status})`);
  }

  return response.json() as Promise<T>;
}

function mergeWithDefault(raw: Partial<SiteContent>): SiteContent {
  return {
    ...defaultSiteContent,
    ...raw,
    profile: {
      ...defaultSiteContent.profile,
      ...(raw.profile ?? {}),
    },
    contact: {
      ...defaultSiteContent.contact,
      ...(raw.contact ?? {}),
    },
    services: raw.services ?? defaultSiteContent.services,
  };
}

export async function getSiteContent(): Promise<SiteContent> {
  try {
    const remote = await fetchJson<Partial<SiteContent>>('/content/get.php');
    return mergeWithDefault(remote);
  } catch {
    const cached = localStorage.getItem(LOCAL_CONTENT_KEY);
    if (cached) {
      return mergeWithDefault(JSON.parse(cached) as Partial<SiteContent>);
    }
    return defaultSiteContent;
  }
}

export async function saveSiteContent(content: SiteContent): Promise<{ mode: 'api' | 'local'; data: SiteContent }> {
  const payload: SiteContent = {
    ...content,
    updatedAt: new Date().toISOString(),
  };

  try {
    const saved = await fetchJson<SiteContent>('/content/update.php', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return { mode: 'api', data: saved };
  } catch {
    localStorage.setItem(LOCAL_CONTENT_KEY, JSON.stringify(payload));
    return { mode: 'local', data: payload };
  }
}

export async function submitAppointment(
  payload: AppointmentPayload
): Promise<{ mode: 'api' | 'local'; record: AppointmentRecord }> {
  try {
    const record = await fetchJson<AppointmentRecord>('/appointments/create.php', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return { mode: 'api', record };
  } catch {
    const record: AppointmentRecord = {
      ...payload,
      id: `apt-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    const existing = getLocalAppointments();
    localStorage.setItem(LOCAL_APPOINTMENTS_KEY, JSON.stringify([record, ...existing]));
    return { mode: 'local', record };
  }
}

export async function listAppointments(): Promise<AppointmentRecord[]> {
  try {
    return await fetchJson<AppointmentRecord[]>('/appointments/list.php');
  } catch {
    return getLocalAppointments();
  }
}

export async function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus
): Promise<AppointmentRecord[]> {
  try {
    return await fetchJson<AppointmentRecord[]>('/appointments/update-status.php', {
      method: 'POST',
      body: JSON.stringify({ id, status }),
    });
  } catch {
    const updated = getLocalAppointments().map((item) =>
      item.id === id ? { ...item, status } : item
    );
    localStorage.setItem(LOCAL_APPOINTMENTS_KEY, JSON.stringify(updated));
    return updated;
  }
}

export async function checkAdminSession(): Promise<{ authenticated: boolean; mode: 'api' | 'local' }> {
  try {
    const res = await fetchJson<{ authenticated: boolean }>('/auth/me.php');
    return { authenticated: res.authenticated, mode: 'api' };
  } catch {
    return {
      authenticated: sessionStorage.getItem(LOCAL_AUTH_KEY) === 'true',
      mode: 'local',
    };
  }
}

export async function loginAdmin(
  username: string,
  password: string
): Promise<{ authenticated: boolean; mode: 'api' | 'local' }> {
  try {
    const res = await fetchJson<{ authenticated: boolean }>('/auth/login.php', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    return { authenticated: res.authenticated, mode: 'api' };
  } catch {
    if (import.meta.env.DEV && username.trim() === 'admin' && password === 'dev-preview') {
      sessionStorage.setItem(LOCAL_AUTH_KEY, 'true');
      return { authenticated: true, mode: 'local' };
    }
    throw new Error(
      import.meta.env.DEV
        ? 'PHP API not running locally. For local UI preview, use admin / dev-preview.'
        : 'Invalid credentials or server unavailable.'
    );
  }
}

export async function logoutAdmin(): Promise<void> {
  sessionStorage.removeItem(LOCAL_AUTH_KEY);
  try {
    await fetchJson('/auth/logout.php', { method: 'POST' });
  } catch {
    // Ignore in local fallback mode
  }
}

function getLocalAppointments(): AppointmentRecord[] {
  const raw = localStorage.getItem(LOCAL_APPOINTMENTS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as AppointmentRecord[];
  } catch {
    return [];
  }
}

export function buildWhatsAppLink(whatsappNumber: string, message: string): string {
  const cleanNumber = whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
