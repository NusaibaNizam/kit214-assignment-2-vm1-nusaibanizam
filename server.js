import express from 'express';
import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist');

app.use(express.static(dist));

// Single-page app: any other path (like /door/123) loads index.html,
// then React Router shows the right page
app.use((req, res) => res.sendFile(path.join(dist, 'index.html')));

const options = {
    key: fs.readFileSync('/etc/ssl/private/apache-selfsigned.key'),
    cert: fs.readFileSync('/etc/ssl/certs/apache-selfsigned.crt')
};
https.createServer(options, app).listen(3389, () => console.log('Front-end HTTPS running on port 3389'));