import { useState } from 'react';
import { GiLotus } from 'react-icons/gi';
import Login from '../components/Login.jsx';
import Rooms from '../components/Rooms.jsx';
import Bookings from '../components/Bookings.jsx';
import Quote from '../components/Quote.jsx';

export default function Dashboard() {
    const [user, setUser] = useState(() => localStorage.getItem('username'));

    function logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('userId');
        setUser(null);
    }

    return (
        <div className="page">
            <header className="banner">
                <GiLotus className="banner-icon" />
                <h1>The Jasmine Dragon</h1>
                {user && <button className="ghost light" onClick={logout}>Log out ({user})</button>}
            </header>
            <Quote />
            {user ? (
                <main className="grid">
                    <Rooms />
                    <Bookings />
                </main>
            ) : (
                <Login onLogin={setUser} />
            )}
        </div>
    );
}