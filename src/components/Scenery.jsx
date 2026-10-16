// Layered mountain silhouettes fading into mist, drawn in SVG (no external images)
export default function Scenery() {
    return (
        <svg className="scenery" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <defs>
                <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#eef1f2" stopOpacity="0" />
                    <stop offset="1" stopColor="#eef1f2" stopOpacity="0.9" />
                </linearGradient>
            </defs>
            <path d="M0 260 L120 170 L210 220 L330 90 L450 210 L560 150 L700 240 L820 120 L960 230 L1080 140 L1200 210 L1320 110 L1440 200 V400 H0 Z" fill="#9fb0c0" opacity="0.45" />
            <path d="M0 300 L150 210 L260 270 L400 160 L520 280 L660 200 L800 290 L940 190 L1100 280 L1240 200 L1440 290 V400 H0 Z" fill="#7f95a8" opacity="0.5" />
            <path d="M0 340 L180 280 L330 330 L480 260 L640 340 L820 290 L1000 345 L1180 285 L1440 340 V400 H0 Z" fill="#64798c" opacity="0.55" />
            <rect x="0" y="150" width="1440" height="250" fill="url(#mist)" />
        </svg>
    );
}