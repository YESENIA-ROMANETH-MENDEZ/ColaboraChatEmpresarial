const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(express.static(path.join(__dirname, 'public')));

function broadcast(message) {
    wss.clients.forEach(client => {
        if(client.readyState === WebSocket.OPEN){
            client.send(message);
        }
    });
}

wss.on('connection', (ws) => {

    const username =
    "Usuario_" + Math.floor(Math.random() * 1000);

    ws.username = username;

    broadcast(
        `🔵 ${username} se ha unido al chat`
    );

    ws.on('message', (message) => {

        const finalMessage =
        `${username}: ${message}`;

        broadcast(finalMessage);
    });

    ws.on('close', () => {

        broadcast(
        `🔴 ${username} abandonó el chat`
        );
    });
});

server.listen(3000, () => {

    console.log(
    'Servidor iniciado en http://localhost:3000'
    );
});
