import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import Rooms from './Rooms.jsx';
import MyBookings from './MyBookings.jsx';
import './styles.css';

function App() {
  const [tab, setTab] = useState('rooms');
  return (
    <main>
      <h1>Đặt phòng họp</h1>
      <nav className="nav-tabs">
        <button type="button" className={`nav-tab ${tab === 'rooms' ? 'active' : ''}`} onClick={() => setTab('rooms')}>
          Phòng họp
        </button>
        <button type="button" className={`nav-tab ${tab === 'bookings' ? 'active' : ''}`} onClick={() => setTab('bookings')}>
          Lịch của tôi
        </button>
        <button type="button" className={`nav-tab ${tab === 'form' ? 'active' : ''}`} onClick={() => setTab('form')}>
          Đặt phòng
        </button>
      </nav>
      {tab === 'rooms' && <Rooms onBookRoom={() => setTab('form')} />}
      {tab === 'bookings' && <MyBookings onBookRoom={() => setTab('form')} />}
      {tab === 'form' && <BookingForm />}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
