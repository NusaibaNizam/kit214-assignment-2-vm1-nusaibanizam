import { useState } from 'react';
import { GiLotus } from 'react-icons/gi';
import Login from '../components/Login.jsx';
import Rooms from '../components/Rooms.jsx';
import Bookings from '../components/Bookings.jsx';
import Quote from '../components/Quote.jsx';
import Scenery from '../components/Scenery.jsx';

export default function Dashboard() {
    const [user, setUser] = useState(() => localStorage.getItem('username'));
    const [refreshKey, setRefreshKey] = useState(0);

    function logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('userId');
        setUser(null);
    }

    if (!user) {
        return (
            <div className="page welcome">
                <Scenery />
                <GiLotus className="welcome-mark" aria-hidden="true" />
                <h1 className="welcome-title display">Jasmine Dragon</h1>
                <p className="welcome-sub">Room bookings</p>
                <Quote />
                <Login onLogin={setUser} />
                <footer className="credits">
                    Lotus icon from <a href="https://game-icons.net">game-icons.net</a> (CC BY 3.0).
                </footer>
            </div>
        );
    }

    return (
        <div className="page">
            <Scenery />
            <header className="topbar">
                <GiLotus className="brand-mark" aria-hidden="true" />
                <h1 className="brand display">Jasmine Dragon<small>Room bookings</small></h1>
                {user && (
                    <>
                        <span className="signed-in">{user}</span>
                        <button className="quiet" onClick={logout}>Log out</button>
                    </>
                )}
            </header>

            <Quote />

            {user ? (
                <main className="layout">
                    <Rooms onChange={() => setRefreshKey(k => k + 1)} />
                    <Bookings refreshKey={refreshKey} />
                </main>
            ) : (
                <Login onLogin={setUser} />
            )}

            <footer className="credits">
                Lotus icon from <a href="https://game-icons.net">game-icons.net</a> (CC BY 3.0).
            </footer>
        </div>
    );
}