import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

export default function Quote() {
    const [quote, setQuote] = useState('');

    useEffect(() => {
        // /quote replies with 418 I'm a Teapot, so read the JSON whatever the status
        fetch(`${API_URL}/quote`)
            .then(res => res.json())
            .then(data => setQuote(data.quote))
            .catch(() => setQuote(''));
    }, []);

    if (!quote) return null;
    return (
        <blockquote className="quote">
            <span className="quote-label">Quote of the day</span>
            {quote}
        </blockquote>
    );
}