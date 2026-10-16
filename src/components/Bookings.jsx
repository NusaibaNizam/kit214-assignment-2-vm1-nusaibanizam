import { useEffect, useState } from 'react';
import { api } from '../api.js';

const TIME_FORMAT = { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' };
const formatTime = iso => new Date(iso).toLocaleString('en-AU', TIME_FORMAT);

function isLive(booking) {
    const now = Date.now();
    return new Date(booking.startTime) <= now && now < new Date(booking.endTime);
}

function BookingList({ bookings, roomNames, myId, emptyText }) {
    if (bookings.length === 0) return <p className="muted">{emptyText}</p>;
    return (
        <ul className="booking-list">
            {bookings.map(b => (
                <li key={b.id} className="booking">
                    <div>
                        <strong>{b.name}</strong>
                        <span className="muted"> in {roomNames[b.roomId] ?? 'Unknown room'}</span>
                    </div>
                    <div className="muted small">{formatTime(b.startTime)} to {formatTime(b.endTime)}</div>
                    <div className="tags">
                        {isLive(b) && <span className="tag live">Live now</span>}
                        {b.userId === myId && <span className="tag">Host</span>}
                        {b.userId !== myId && b.invitedUserIds.includes(myId) && <span className="tag">Invited</span>}
                    </div>
                </li>
            ))}
        </ul>
    );
}

export default function Bookings() {
    const [allBookings, setAllBookings] = useState([]);
    const [myBookings, setMyBookings] = useState([]);
    const [roomNames, setRoomNames] = useState({});
    const [error, setError] = useState('');
    const myId = localStorage.getItem('userId');

    async function load() {
        try {
            // Three requests at once: all upcoming bookings, my bookings and invites, and room names
            const [all, mine, rooms] = await Promise.all([api('/bookings'), api('/invites'), api('/rooms')]);
            setAllBookings(all);
            setMyBookings(mine);
            setRoomNames(Object.fromEntries(rooms.map(r => [r.id, r.name])));
            setError('');
        } catch (err) {
            setError(err.message);
        }
    }

    useEffect(() => { load(); }, []);

    return (
        <section className="card">
            <div className="card-head">
                <h2>Meetings</h2>
                <button className="ghost" onClick={load}>Refresh</button>
            </div>
            {error && <p className="error">{error}</p>}

            <h3>My bookings &amp; invites</h3>
            <BookingList bookings={myBookings} roomNames={roomNames} myId={myId} emptyText="No bookings or invites yet." />

            <h3>All upcoming bookings</h3>
            <BookingList bookings={allBookings} roomNames={roomNames} myId={myId} emptyText="No upcoming bookings." />
        </section>
    );
}