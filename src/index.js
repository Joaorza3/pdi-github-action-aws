import express from 'express';

import { Controller } from './app/controller.js';

const app = express();
const PORT = process.env.PORT || 4002;

const controller = new Controller();

app.get('/', (req, res) => {
    controller.sendHello(req, res);
});

app.get('/goodbye', (req, res) => {
    controller.sendGoodbye(req, res);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});