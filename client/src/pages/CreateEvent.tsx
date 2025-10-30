import React, { useState } from 'react';
import { createEvent } from '../api';
import { useNavigate } from 'react-router-dom';

export default function CreateEvent() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [locName, setLocName] = useState('');
  const [lat, setLat] = useState<number|''>('');
  const [lng, setLng] = useState<number|''>('');
  const [date, setDate] = useState('');
  const [maxParticipants, setMaxParticipants] = useState<number|''>('');
  const navigate = useNavigate();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !lat || !lng || !date || !maxParticipants) return alert('Please fill required fields');
    try {
      const ev = await createEvent({
        title,
        description,
        location: { name: locName || 'Unknown', lat: Number(lat), lng: Number(lng) },
        date: new Date(date).toISOString(),
        maxParticipants: Number(maxParticipants),
      });
      alert('Created');
      navigate('/');
    } catch (err: any) {
      alert(err.message || 'Create failed');
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 600 }}>
      <h2>Create Event</h2>
      <div><label>Title*<br/><input value={title} onChange={e=>setTitle(e.target.value)} /></label></div>
      <div><label>Description<br/><textarea value={description} onChange={e=>setDescription(e.target.value)} /></label></div>
      <div><label>Location name<br/><input value={locName} onChange={e=>setLocName(e.target.value)} /></label></div>
      <div style={{ display:'flex', gap:8 }}>
        <label>Lat*<br/><input value={lat} onChange={e=>setLat(e.target.value === '' ? '' : Number(e.target.value))} /></label>
        <label>Lng*<br/><input value={lng} onChange={e=>setLng(e.target.value === '' ? '' : Number(e.target.value))} /></label>
      </div>
      <div><label>Date*<br/><input type="datetime-local" value={date} onChange={e=>setDate(e.target.value)} /></label></div>
      <div><label>Max participants*<br/><input type="number" value={maxParticipants} onChange={e=>setMaxParticipants(e.target.value === '' ? '' : Number(e.target.value))} /></label></div>
      <div style={{ marginTop: 12 }}>
        <button type="submit">Create</button>
      </div>
    </form>
  );
}
