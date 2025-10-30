import React, { useEffect, useState } from 'react';
import { listEvents } from '../api';
import { Link } from 'react-router-dom';

export default function EventsList() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState('');
  const [useLocation, setUseLocation] = useState(false);
  const [latLng, setLatLng] = useState<{lat:number;lng:number}|null>(null);
  const [radiusKm, setRadiusKm] = useState(10);

  useEffect(() => { load(); }, []);

  async function load(query?: string) {
    setLoading(true);
    try {
      const res = await listEvents(query || q);
      setEvents(res);
    } catch (err) {
      console.error(err);
      alert('Failed to load events');
    } finally { setLoading(false); }
  }

  function useMyLocation() {
    if (!navigator.geolocation) return alert('Geolocation not supported');
    navigator.geolocation.getCurrentPosition(({coords}) => {
      setLatLng({ lat: coords.latitude, lng: coords.longitude });
      setUseLocation(true);
      // now call listEvents with lat/lng/radius
      listEvents(q, coords.latitude, coords.longitude, radiusKm).then(setEvents).catch(err => console.error(err));
    }, () => alert('Unable to get location'));
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input placeholder="Search by title or location" value={q} onChange={e=>setQ(e.target.value)} />
        <button onClick={()=>load(q)}>Search</button>
        <button onClick={useMyLocation}>Use my location</button>
        <Link to="/create"><button>Create</button></Link>
      </div>

      {useLocation && latLng && (
        <div style={{ marginTop: 8 }}>
          Showing results within <input type="number" value={radiusKm} onChange={e=>setRadiusKm(Number(e.target.value))} style={{ width:80 }} /> km of your location.
          <button onClick={() => { if(latLng) listEvents(q, latLng.lat, latLng.lng, radiusKm).then(setEvents); }}>Apply</button>
        </div>
      )}

      {loading ? <p>Loading...</p> : (
        <ul style={{ marginTop: 12 }}>
          {events.length === 0 && <li>No events found.</li>}
          {events.map(ev => (
            <li key={ev.id} style={{ marginBottom: 12, padding: 12, border: '1px solid #ddd', borderRadius: 6 }}>
              <Link to={`/events/${ev.id}`} style={{ fontWeight: 600 }}>{ev.title}</Link>
              <div>{ev.location?.name} • {new Date(ev.date).toLocaleString()}</div>
              <div>{ev.description}</div>
              {ev.distanceKm !== undefined && <div>Distance: {ev.distanceKm} km</div>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
