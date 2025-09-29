import { WebSocket } from "ws";
import { randomUUID } from 'crypto';
export class Player {
    socket;
    name;
    id;
    score;
    constructor(socket) {
        this.socket = socket;
        this.name = "";
        this.id = randomUUID();
        this.score = 0; // 0 points intially when starting the game
    }
    setName(name) {
        this.name = name;
    }
}
//# sourceMappingURL=Player.js.map