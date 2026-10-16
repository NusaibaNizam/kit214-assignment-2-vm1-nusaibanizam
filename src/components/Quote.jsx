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

    // Quotes look like: "text" - Character, Anime
    const split = quote.lastIndexOf(' - ');
    const text = split > 0 ? quote.slice(0, split) : quote;
    const who = split > 0 ? quote.slice(split + 3) : '';

    return (
        <figure className="quote">
            <blockquote>{text}</blockquote>
            {who && <figcaption>{who}</figcaption>}
        </figure>
    );
}