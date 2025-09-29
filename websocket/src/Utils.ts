import { Room } from "./Room.js";
import { WebSocket } from "ws";

type ServerToClient = Room | string

export function broadcast(socket: WebSocket, type: string, payload: ServerToClient){
    socket.send(JSON.stringify(
        {
            type: type,
            payload: payload
        }
    ))
}