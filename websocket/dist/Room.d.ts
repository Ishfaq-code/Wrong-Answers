import { Player } from "./Player.js";
export declare class Room {
    gameId: string;
    private players;
    host: Player;
    gameStatus: string;
    minPlayers: number;
    maxPlayers: number;
    constructor(host: Player, gameID?: string);
    checkPlayer(player: Player): boolean;
    checkPlayerCount(): boolean;
    addPlayer(player: Player): void;
    removePlayer(player: Player): void;
    broadcastAll(): void;
}
//# sourceMappingURL=Room.d.ts.map