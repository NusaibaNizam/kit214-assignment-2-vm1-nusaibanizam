import { useEffect, useState } from 'react';
import { api } from '../api.js';

const clock = iso => new Date(iso).toLocaleTimeString('en-AU', { hour: 'numeric', minute: '2-digit' });
const day = iso => new Date(iso).toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short' });

function isLive(booking) {
    const now = Date.now();
    return new Date(booking.startTime) <= now && now < new Date(booking.endTime);
}

function Timeline({ bookings, roomNames, myId, emptyText }) {
    if (bookings.length === 0) return <p className="muted">{emptyText}</p>;
    return (
        <ul className="timeline">
            {bookings.map(b => (
                <li key={b.id} className={`slot ${isLive(b) ? 'live' : ''}`}>
                    <time dateTime={b.startTime}>
                        {clock(b.startTime)}
                        <span>{day(b.startTime)}</span>
                    </time>
                    <div>
                        <div className="slot-title">{b.name}</div>
                        <div className="slot-meta">{roomNames[b.roomId] ?? 'Unknown room'}, until {clock(b.endTime)}</div>
                        <div className="tags">
                            {isLive(b) && <span className="tag live">Live now</span>}
                            {b.userId === myId && <span className="tag">Host</span>}
                            {b.userId !== myId && b.invitedUserIds.includes(myId) && <span className="tag">Invited</span>}
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    );
}

export default function Bookings({ refreshKey }) {
    const [allBookings, setAllBookings] = useState([]);
    const [myBookings, setMyBookings] = useState([]);
    const [roomNames, setRoomNames] = useState({});
    const [error, setError] = useState('');
    const myId = localStorage.getItem('userId');

    async function load() {
        try {
            const [all, mine, rooms] = await Promise.all([api('/bookings'), api('/invites'), api('/rooms')]);
            setAllBookings(all);
            setMyBookings(mine);
            setRoomNames(Object.fromEntries(rooms.map(r => [r.id, r.name])));
            setError('');
        } catch (err) {
            setError(err.message);
        }
    }

    useEffect(() => { load(); }, [refreshKey]);

    return (
        <section className="panel">
            <div className="panel-head">
                <h2 className="display">Meetings</h2>
                <button className="quiet" onClick={load}>Refresh</button>
            </div>
            {error && <p className="error">{error}</p>}

            <h3>My bookings and invitations</h3>
            <Timeline bookings={myBookings} roomNames={roomNames} myId={myId}
                emptyText="Nothing booked yet. Bookings and invitations will show here." />

            <h3>All upcoming bookings</h3>
            <Timeline bookings={allBookings} roomNames={roomNames} myId={myId}
                emptyText="No upcoming bookings." />
        </section>
    );
}