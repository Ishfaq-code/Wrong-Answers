import { GAME_STATUS, SOCKET_EVENTS } from "./Constants.js";
import { Player } from "./Player.js";
import { randomUUID } from 'crypto';
import { broadcast } from "./Utils.js";
export class Room {
    gameId; // This is the game code/link at the URL players will use to join
    players; // Array of all the players in the game
    host; // Host of the lobby
    gameStatus; // Current status of the game
    minPlayers;
    maxPlayers;
    constructor(host, gameID) {
        this.gameId = gameID || randomUUID().slice(0, 6);
        this.host = host;
        this.players = [host]; // Only host to start
        this.minPlayers = 3;
        this.maxPlayers = 8;
        this.gameStatus = GAME_STATUS.WAITING;
    }
    checkPlayer(player) {
        if (this.players.includes(player)) {
            return true;
        }
        return false;
    }
    checkPlayerCount() {
        return this.players.length < this.maxPlayers;
    }
    addPlayer(player) {
        if (this.checkPlayerCount()) {
            this.players.push(player);
        }
    }
    removePlayer(player) {
        if (this.players.length > 0) {
            this.players = this.players.filter((currPlayer) => currPlayer != player);
        }
    }
    broadcastAll() {
        this.players.forEach((player) => {
            broadcast(player.socket, SOCKET_EVENTS.SUCCESS_JOIN_ROOM, this);
        });
    }
}
//# sourceMappingURL=Room.js.map