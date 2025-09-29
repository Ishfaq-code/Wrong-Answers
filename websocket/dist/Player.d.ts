import { WebSocket } from "ws";
export declare class Player {
    socket: WebSocket;
    name: string;
    id: string;
    score: number;
    constructor(socket: WebSocket);
    setName(name: string): void;
}
//# sourceMappingURL=Player.d.ts.map