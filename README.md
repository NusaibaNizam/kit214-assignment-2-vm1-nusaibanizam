# Room Booking Front-End (VM1)

My React front-end for the KIT514 room booking platform. It talks to my Management API (VM3). Rooms are entered through the provided front-end, which uses my Room Service (VM2).

## Features

- **Log in and register.** Every request after login sends the JWT as a Bearer token.
- **Rooms:** list, create (whiteboard or custom game), delete, and import UTAS venues with **Scrape rooms**.
- **Booking:** pick a room, then a meeting name, start time and length.
- **Bookings:** "My bookings and invitations" plus "All upcoming bookings", tagged **Live now**, **Host** or **Invited**.
- **Door screen** (`/door/:roomId`), styled like the panels outside UTAS rooms:
  - room name and a live clock
  - the current meeting and the next one
  - green when the room is free, red when it's in use
  - refreshes every 30 seconds
  - a **Scan to book** QR code that opens this site with that room's booking form already open (`/?book=<roomId>`)
- **Quote of the day** from the Management API (`GET /quote`).
- **Errors from the API** are shown on screen exactly as the API returns them.

## Tech

React 19, Vite 8, React Router 7, react-icons (Game Icons), qrcode.react, and Express 5 to serve the build over HTTPS.

## VM configuration

- **Node.js 20** (installed from NodeSource)
- **HTTPS:** the self-signed certificate from Tutorial 4
  - key: `/etc/ssl/private/apache-selfsigned.key`
  - certificate: `/etc/ssl/certs/apache-selfsigned.crt`
  - so the app user can read the key: `sudo chown -R kit214 /etc/ssl/private/`
- **Port 3389**, the port Azure Labs forwards to the VM
- **`.env`** (copy `.env.example`):

| Key                     | Value                                                          |
| ----------------------- | -------------------------------------------------------------- |
| `VITE_API_URL`          | Management API URL (VM3), e.g. `https://<vm3-host>:<port>`     |
| `VITE_ROOM_SERVICE_URL` | Room Service URL (VM2), filled in for you when creating a room |

Vite builds these values into the site, so run `npm run build` again after changing them.

## Run

```bash
npm install
npm run build     # builds the site into dist/
node server.js    # serves it on https://<vm1-host>:<port>
```

`server.js` serves `dist/` and returns `index.html` for any other path, so links like `/door/<roomId>` still work after a refresh.

## Project layout

| Path                       | Purpose                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------- |
| `server.js`                | HTTPS server for the built site                                                       |
| `src/api.js`               | Calls the Management API, adds the token, and turns API errors into readable messages |
| `src/pages/Dashboard.jsx`  | Login screen, or rooms and bookings once logged in                                    |
| `src/pages/DoorScreen.jsx` | Door screen for one room                                                              |
| `src/components/`          | Rooms, Bookings, BookQr, Quote, Login, Scenery                                        |
| `src/index.css`            | Styles                                                                                |

## Credits

- Lotus icon: [Game Icons](https://game-icons.net), CC BY 3.0, used through react-icons
- References are listed in the **VM3 repository README**

## Generative AI

Claude (Anthropic) assisted with planning, debugging, finding libraries and APIs, and suggesting example code.