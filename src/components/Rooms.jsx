import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';

export default function Rooms() {
    const [rooms, setRooms] = useState([]);
    const [name, setName] = useState('');
    const [targetUrl, setTargetUrl] = useState(import.meta.env.VITE_ROOM_SERVICE_URL ?? '');
    const [interfaceType, setInterfaceType] = useState('whiteboard');
    const [error, setError] = useState('');

    async function loadRooms() {
        try {
            setRooms(await api('/rooms'));
            setError('');
        } catch (err) {
            setError(err.message);
        }
    }

    useEffect(() => { loadRooms(); }, []);

    async function createRoom(event) {
        event.preventDefault();
        try {
            await api('/rooms', { method: 'POST', body: { name, targetUrl, interfaceType } });
            setName('');
            loadRooms();
        } catch (err) {
            setError(err.message);
        }
    }

    async function deleteRoom(room) {
        try {
            await api(`/rooms/${room.id}`, { method: 'DELETE' });
            loadRooms();
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <section className="panel">
            <div className="panel-head">
                <h2 className="display">Rooms</h2>
                <span className="count">{rooms.length}</span>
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

            <ul className="room-list">
                {rooms.map(room => (
                    <li key={room.id} className="room">
                        <span className="room-name">{room.name}</span>
                        <Link to={`/door/${room.id}`} className="button quiet">Door screen</Link>
                        <button className="delete" onClick={() => deleteRoom(room)} aria-label={`Delete ${room.name}`}>Delete</button>
                    </li>
                ))}
            </ul>
        </section>
    );
}