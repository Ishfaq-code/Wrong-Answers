import { Room } from "./Room.js";
import { WebSocket } from "ws";
type ServerToClient = Room | string;
export declare function broadcast(socket: WebSocket, type: string, payload: ServerToClient): void;
export {};
//# sourceMappingURL=Utils.d.ts.map