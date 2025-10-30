import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getEvent, joinEvent } from '../api';

export default function EventDetail() {
  const { id } = useParams<{id:string}>();
  const [event, setEvent] = useState<any|null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getEvent(id).then(setEvent).catch(err => alert('Failed to load')).finally(()=>setLoading(false));
  }, [id]);

  async function onJoin() {
    if (!id) return;
    try {
      const updated = await joinEvent(id);
      setEvent(updated);
      alert('Joined!');
    } catch (err: any) {
      alert(err.message || 'Join failed');
    }
  }

  if (loading) return <div>Loading...</div>;
  if (!event) return <div>No event found</div>;

  return (
    <div>
      <h2>{event.title}</h2>
      <div>{event.location?.name} • {new Date(event.date).toLocaleString()}</div>
      <p>{event.description}</p>
      <div>Participants: {event.currentParticipants}/{event.maxParticipants}</div>
      <div style={{ marginTop: 12 }}>
        <button onClick={onJoin} disabled={event.currentParticipants >= event.maxParticipants}>Join</button>
      </div>
    </div>
  );
}
