import {useEffect, useState} from 'react';

export default function Rooms({onBookRoom}) {
  const [rooms, setRooms] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/rooms')
      .then((r) => {
        if (!r.ok) throw new Error('Không tải được danh sách phòng');
        return r.json();
      })
      .then(setRooms)
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p className="error-text">{error}</p>;

  return (
    <section className="room-list">
      {rooms.map((room) => (
        <article key={room.id} className="room-card">
          <div>
            <h2>{room.name}</h2>
            <p>Sức chứa: {room.capacity} người</p>
          </div>
          <button type="button" className="btn-primary" onClick={() => onBookRoom(room.id)}>
            Đặt phòng
          </button>
        </article>
      ))}
    </section>
  );
}
