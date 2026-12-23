import {useEffect, useState} from 'react';

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

export default function MyBookings({onBookRoom}) {
  const [bookings, setBookings] = useState([]);
  const [confirmingId, setConfirmingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/bookings?owner=Nam')
      .then((r) => {
        if (!r.ok) throw new Error('Không tải được danh sách lịch');
        return r.json();
      })
      .then(setBookings)
      .catch((err) => setError(err.message));
  }, []);

  const cancelBooking = async (id) => {
    setError('');
    try {
      const response = await fetch(`/api/bookings/${id}/cancel`, {method: 'PATCH'});
      if (!response.ok) throw new Error('Không thể hủy lịch');
      setBookings((prev) => prev.filter((item) => item.id !== id));
      setConfirmingId(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="booking-list">
      {error && <p className="error-text">{error}</p>}
      {bookings.length === 0 ? (
        <div className="empty-state">
          <p>Bạn chưa có lịch đặt phòng nào.</p>
          <button type="button" className="btn-primary" onClick={onBookRoom}>
            Đặt phòng
          </button>
        </div>
      ) : (
        bookings.map((b) => (
          <article key={b.id} className="booking-card">
            <div>
              <h2>{b.title}</h2>
              <p>{b.roomName}</p>
              <p>{formatDate(b.date)} · {b.startTime}–{b.endTime}</p>
            </div>
            <div className="booking-actions">
              {confirmingId === b.id ? (
                <>
                  <button type="button" className="btn-primary" onClick={() => cancelBooking(b.id)}>
                    Chắc chắn hủy
                  </button>
                  <button type="button" className="btn-secondary" onClick={() => setConfirmingId(null)}>
                    Giữ lại
                  </button>
                </>
              ) : (
                <button type="button" className="btn-secondary" onClick={() => setConfirmingId(b.id)}>
                  Hủy lịch
                </button>
              )}
            </div>
          </article>
        ))
      )}
    </section>
  );
}
