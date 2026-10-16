import { useState } from 'react';
import { api } from '../api.js';

export default function Login({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');
        try {
            const data = await api('/login', { method: 'POST', body: { username, password } });
            localStorage.setItem('token', data.token);
            localStorage.setItem('username', data.username);
            localStorage.setItem('userId', data.userId);
            onLogin(data.username);
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <form className="panel login" onSubmit={handleSubmit}>
            <h2 className="display">Welcome back</h2>
            <p className="muted">Log in to book a room.</p>
            <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
            <button type="submit" className="primary">Log in</button>
            {error && <p className="error">{error}</p>}
        </form>
    );
}