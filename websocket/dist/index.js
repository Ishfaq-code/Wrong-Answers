import { WebSocketServer } from 'ws';
import url from 'url';
import { disconnect } from 'process';
import { GameManager } from './GameManager.js';
import { Player } from './Player.js';
const wss = new WebSocketServer({ port: 8080 });
const gameManager = new GameManager();
wss.on('connection', function connection(ws, req) {
    //@ts-ignore
    ws.on("error", console.error);
    const newPlayer = new Player(ws);
    gameManager.addPlayer(newPlayer);
    ws.on('close', () => {
        gameManager.removePlayer(newPlayer);
    });
});
console.log('done');
//# sourceMappingURL=index.js.map