import { useState } from 'react';
import { GiLotus } from 'react-icons/gi';
import Login from '../components/Login.jsx';
import Rooms from '../components/Rooms.jsx';

export default function Dashboard() {
    const [user, setUser] = useState(() => localStorage.getItem('username'));

    function logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        setUser(null);
    }

    return (
        <div className="page">
            <header className="banner">
                <GiLotus className="banner-icon" />
                <h1>The Jasmine Dragon</h1>
                {user && <button className="ghost light" onClick={logout}>Log out ({user})</button>}
            </header>

            {user ? (
                <main className="grid">
                    <Rooms />
                </main>
            ) : (
                <Login onLogin={setUser} />
            )}
        </div>
    );
}