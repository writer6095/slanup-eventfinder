const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

export type EventCreate = {
  title: string;
  description?: string;
  location: { name: string; lat: number; lng: number };
  date: string;
  maxParticipants: number;
};

export async function listEvents(q?: string, lat?: number, lng?: number, radiusKm?: number) {
  const params = new URLSearchParams();
  if (q) params.append('q', q);
  if (lat !== undefined) params.append('lat', String(lat));
  if (lng !== undefined) params.append('lng', String(lng));
  if (radiusKm !== undefined) params.append('radiusKm', String(radiusKm));
  const res = await fetch(`${BASE}/api/events?${params.toString()}`);
  if (!res.ok) throw new Error('Failed to load events');
  return res.json();
}

export async function getEvent(id: string) {
  const res = await fetch(`${BASE}/api/events/${id}`);
  if (!res.ok) throw new Error('Not found');
  return res.json();
}

export async function createEvent(payload: EventCreate) {
  const res = await fetch(`${BASE}/api/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Create failed');
  return data;
}

export async function joinEvent(id: string) {
  const res = await fetch(`${BASE}/api/events/${id}/join`, { method: 'POST' });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Join failed');
  return data;
}