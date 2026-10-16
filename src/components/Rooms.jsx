import { useEffect, useState } from 'react';
import { GiWhirlwind, GiWaterDrop, GiMountains, GiFire } from 'react-icons/gi';
import { api } from '../api.js';

const ELEMENTS = [
    { Icon: GiWhirlwind, nation: 'air' },
    { Icon: GiWaterDrop, nation: 'water' },
    { Icon: GiMountains, nation: 'earth' },
    { Icon: GiFire, nation: 'fire' }
];

// A room always gets the same element, worked out from its name
function elementFor(name) {
    const sum = [...name].reduce((total, ch) => total + ch.charCodeAt(0), 0);
    return ELEMENTS[sum % ELEMENTS.length];
}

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
            setError(err.message);   // e.g. "A room named ... already exists."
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
        <section className="card">
            <h2>Rooms</h2>

            <form onSubmit={createRoom}>
                <input placeholder="Room name" value={name} onChange={e => setName(e.target.value)} />
                <input placeholder="Room service URL" value={targetUrl} onChange={e => setTargetUrl(e.target.value)} />
                <select value={interfaceType} onChange={e => setInterfaceType(e.target.value)}>
                    <option value="whiteboard">Whiteboard</option>
                    <option value="custom">Custom game</option>
                </select>
                <button type="submit">Create room</button>
            </form>

            {error && <p className="error">{error}</p>}

            <ul className="room-list">
                {rooms.map(room => {
                    const { Icon, nation } = elementFor(room.name);
                    return (
                        <li key={room.id} className={`room ${nation}`}>
                            <Icon className="room-icon" />
                            <span className="room-name">{room.name}</span>
                            <button className="danger" onClick={() => deleteRoom(room)}>Delete</button>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}