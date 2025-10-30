// server/index.js
const express = require('express');
const { v4: uuidv4 } = require('uuid');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(bodyParser.json());
app.use(cors());

// In-memory events store
let events = [];

/** Utility: haversine distance (km) */
function haversine(lat1, lon1, lat2, lon2) {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(a));
}

/** POST /api/events - create an event */
app.post('/api/events', (req, res) => {
  try {
    const { title, description, location, date, maxParticipants } = req.body;
    if (!title || !location || typeof location.lat !== 'number' || typeof location.lng !== 'number' || !date || !maxParticipants) {
      return res.status(400).json({ error: 'Missing required fields: title, location{lat,lng}, date, maxParticipants' });
    }
    const event = {
      id: uuidv4(),
      title,
      description: description || '',
      location,
      date,
      maxParticipants: Number(maxParticipants),
      currentParticipants: 0,
      createdAt: new Date().toISOString(),
    };
    events.push(event);
    return res.status(201).json(event);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

/** GET /api/events - list events with optional q, lat,lng,radiusKm */
app.get('/api/events', (req, res) => {
  const { lat, lng, radiusKm, q } = req.query;
  let out = events.slice(); // shallow copy

  if (q) {
    const qq = q.toLowerCase();
    out = out.filter(e =>
      e.title.toLowerCase().includes(qq) ||
      (e.description || '').toLowerCase().includes(qq) ||
      (e.location.name || '').toLowerCase().includes(qq)
    );
  }

  if (lat && lng && radiusKm) {
    const la = Number(lat);
    const ln = Number(lng);
    const r = Number(radiusKm);
    out = out
      .map(e => {
        const d = haversine(la, ln, e.location.lat, e.location.lng);
        return { ...e, distanceKm: Number(d.toFixed(3)) };
      })
      .filter(e => e.distanceKm <= r)
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }

  return res.json(out);
});

/** GET /api/events/:id */
app.get('/api/events/:id', (req, res) => {
  const e = events.find(x => x.id === req.params.id);
  if (!e) return res.status(404).json({ error: 'Not found' });
  return res.json(e);
});

/** Optional: POST /api/events/:id/join to increment participants */
app.post('/api/events/:id/join', (req, res) => {
  const e = events.find(x => x.id === req.params.id);
  if (!e) return res.status(404).json({ error: 'Not found' });
  if (e.currentParticipants >= e.maxParticipants) return res.status(400).json({ error: 'Event full' });
  e.currentParticipants += 1;
  return res.json(e);
});

/** Seed example events for local dev */
function seed() {
  if (events.length) return;
  events.push(
    {
      id: uuidv4(),
      title: 'Open Mic Night',
      description: 'Local artists performing original songs and comedy.',
      location: { name: 'Cafe Blue', lat: 12.9715987, lng: 77.5945627 },
      date: new Date(Date.now() + 86400000).toISOString(),
      maxParticipants: 50,
      currentParticipants: 5,
      createdAt: new Date().toISOString(),
    },
    {
      id: uuidv4(),
      title: 'Yoga in the Park',
      description: 'Free morning yoga session. Bring your mat.',
      location: { name: 'City Park', lat: 12.976229, lng: 77.603287 },
      date: new Date(Date.now() + 172800000).toISOString(),
      maxParticipants: 30,
      currentParticipants: 10,
      createdAt: new Date().toISOString(),
    }
  );
}
seed();

app.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
});
