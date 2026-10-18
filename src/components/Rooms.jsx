import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../api.js';

// Current local time in the format a datetime-local input expects
function localNow() {
    const d = new Date();
    d.setSeconds(0, 0);
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

function BookForm({ room, onBooked, onCancel }) {
    const [name, setName] = useState('');
    const [start, setStart] = useState(localNow());
    const [minutes, setMinutes] = useState('30');
    const [error, setError] = useState('');

    async function submit(event) {
        event.preventDefault();
        const startTime = new Date(start);
        const valid = !isNaN(startTime);
        try {
            await api('/bookings', {
                method: 'POST',
                body: {
                    name,
                    roomId: room.id,
                    startTime: valid ? startTime.toISOString() : '',
                    endTime: valid ? new Date(startTime.getTime() + Number(minutes) * 60000).toISOString() : ''
                }
            });
            onBooked();
        } catch (err) {
            setError(err.message);   // e.g. "This room is already booked during that time."
        }
    }

    return (
        <form className="book-form" onSubmit={submit}>
            <input placeholder="Meeting name" value={name} onChange={e => setName(e.target.value)} />
            <input type="datetime-local" value={start} onChange={e => setStart(e.target.value)} />
            <select value={minutes} onChange={e => setMinutes(e.target.value)}>
                <option value="15">15 min</option>
                <option value="30">30 min</option>
                <option value="60">1 hour</option>
                <option value="90">1.5 hours</option>
            </select>
            <div className="actions">
                <button type="submit" className="primary">Book {room.name}</button>
                <button type="button" className="quiet" onClick={onCancel}>Cancel</button>
            </div>
            {error && <p className="error">{error}</p>}
        </form>
    );
}

export default function Rooms({ onChange }) {
    const [rooms, setRooms] = useState([]);
    const [name, setName] = useState('');
    const [targetUrl, setTargetUrl] = useState(import.meta.env.VITE_ROOM_SERVICE_URL ?? '');
    const [interfaceType, setInterfaceType] = useState('whiteboard');
    const [bookingRoomId, setBookingRoomId] = useState(null);
    const [error, setError] = useState('');
    const [searchParams, setSearchParams] = useSearchParams();
    const [notice, setNotice] = useState('');

    async function loadRooms() {
        try {
            setRooms(await api('/rooms'));
            setError('');
        } catch (err) {
            setError(err.message);
        }
    }

    useEffect(() => { loadRooms(); }, []);

    // Opened from a door screen QR code (/?book=roomId): open that room's booking form
    useEffect(() => {
        const wanted = searchParams.get('book');
        const room = rooms.find(r => String(r.id) === wanted);
        if (!room) return;
        setBookingRoomId(room.id);
        setSearchParams({}, { replace: true });   // tidy the URL
        document.getElementById(`room-${room.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, [rooms, searchParams]);

    async function createRoom(event) {
        event.preventDefault();
        try {
            await api('/rooms', { method: 'POST', body: { name, targetUrl, interfaceType } });
            setName('');
            setNotice('');
            loadRooms();
        } catch (err) {
            setError(err.message);
        }
    }

    async function deleteRoom(room) {
        try {
            await api(`/rooms/${room.id}`, { method: 'DELETE' });
            setNotice('');
            loadRooms();
            onChange?.();   // its bookings are gone too
        } catch (err) {
            setError(err.message);
        }
    }

    async function scrapeRooms() {
        try {
            const found = await api('/scrape');
            setNotice(`Imported ${found.length} venues from the UTAS venue hire page.`);
            loadRooms();
        } catch (err) {
            setError(err.message);
        }
    }

    function booked(room) {
        setBookingRoomId(null);
        setNotice(`Booked ${room.name}.`);
        onChange?.();   // tells the Meetings panel to reload
    }

    return (
        <section className="panel">
            <div className="panel-head">
                <h2 className="display">Rooms <span className="count">{rooms.length}</span></h2>
                <button className="quiet" onClick={scrapeRooms}>Scrape rooms</button>
            </div>

            <form className="create-room" onSubmit={createRoom}>
                <input placeholder="Room name" value={name} onChange={e => setName(e.target.value)} />
                <select value={interfaceType} onChange={e => setInterfaceType(e.target.value)}>
                    <option value="whiteboard">Whiteboard</option>
                    <option value="custom">Custom game</option>
                </select>
                <input className="wide" placeholder="Room service URL" value={targetUrl} onChange={e => setTargetUrl(e.target.value)} />
                <button type="submit" className="primary">Create room</button>
            </form>

            {error && <p className="error">{error}</p>}
            {notice && <p className="notice">{notice}</p>}

            <ul className="room-list">
                {rooms.map(room => (
                    <li key={room.id} id={`room-${room.id}`} className="room">
                        <div className="room-row">
                            <span className="room-name">{room.name}</span>
                            <button className="quiet" onClick={() => setBookingRoomId(bookingRoomId === room.id ? null : room.id)}>Book</button>
                            <Link to={`/door/${room.id}`} className="button quiet">Door screen</Link>
                            <button className="delete" onClick={() => deleteRoom(room)} aria-label={`Delete ${room.name}`}>Delete</button>
                        </div>
                        {bookingRoomId === room.id && (
                            <BookForm room={room} onBooked={() => booked(room)} onCancel={() => setBookingRoomId(null)} />
                        )}
                    </li>
                ))}
            </ul>
        </section>
    );
}