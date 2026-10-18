import { QRCodeSVG } from 'qrcode.react';

// "Scan to book": opens this app with the booking form for this room
export default function BookQr({ roomId, roomName }) {
    const url = `${window.location.origin}/?book=${encodeURIComponent(roomId)}`;
    return (
        <div className="book-qr">
            <div className="book-qr-code">
                <QRCodeSVG value={url} size={132} marginSize={1} />
            </div>
            <div>
                <strong>Scan to book</strong>
                {roomName && <span>{roomName}</span>}
            </div>
        </div>
    );
}