import { Room } from "./Room.js";
import { WebSocket } from "ws";
export function broadcast(socket, type, payload) {
    socket.send(JSON.stringify({
        type: type,
        payload: payload
    }));
}
//# sourceMappingURL=Utils.js.map