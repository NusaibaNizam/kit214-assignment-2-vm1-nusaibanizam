import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../api.js';
import Scenery from '../components/Scenery.jsx';
import BookQr from '../components/BookQr.jsx';

const clock = d => new Date(d).toLocaleTimeString('en-AU', { hour: 'numeric', minute: '2-digit' });

// Shows the day too when the meeting isn't today
function when(iso) {
    const date = new Date(iso);
    const sameDay = date.toDateString() === new Date().toDateString();
    return sameDay ? clock(date) : `${date.toLocaleDateString('en-AU', { weekday: 'long' })} ${clock(date)}`;
}

export default function DoorScreen() {
    const { roomId } = useParams();
    const [room, setRoom] = useState(null);
    const [bookings, setBookings] = useState([]);
    const [now, setNow] = useState(new Date());
    const [error, setError] = useState('');

    // The clock ticks every second
    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // Room details and its bookings refresh every 30 seconds
    useEffect(() => {
        async function load() {
            try {
                const [roomData, all] = await Promise.all([api(`/rooms/${roomId}`), api('/bookings')]);
                setRoom(roomData);
                setBookings(all
                    .filter(b => b.roomId === roomId)
                    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime)));
                setError('');
            } catch (err) {
                setError(err.message);
            }
        }
        load();
        const timer = setInterval(load, 30 * 1000);
        return () => clearInterval(timer);
    }, [roomId]);

    const current = bookings.find(b => new Date(b.startTime) <= now && now < new Date(b.endTime));
    const next = bookings.find(b => new Date(b.startTime) > now);

    return (
        <div className={`door ${current ? 'in-use' : 'available'}`}>
            <Scenery />

            <header className="door-top">
                <h1 className="display">{room?.name ?? 'Loading room'}</h1>
                <div className="door-clock">
                    {clock(now)}
                    <span>{now.toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
                </div>
            </header>

            <main className="door-status">
                <p className="door-state display">{current ? 'In use' : 'Available'}</p>
                {current && (
                    <>
                        <p className="door-meeting">{current.name}</p>
                        <p className="door-time">{clock(current.startTime)} to {clock(current.endTime)}</p>
                    </>
                )}
                {error && <p className="error">{error}</p>}
            </main>


            <BookQr roomId={roomId} roomName={room?.name} />
            <footer className="door-next">
                <span>{next ? <>Next: <strong>{next.name}</strong>, {when(next.startTime)}</> : 'No upcoming meetings'}</span>
                <Link to="/" className="door-back">Back to bookings</Link>
            </footer>
        </div>
    );
}