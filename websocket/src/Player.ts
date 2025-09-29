import { WebSocket } from "ws";
import { randomUUID } from 'crypto';


export class Player{
    public socket: WebSocket
    public name: string
    public id: string
    public score: number

    constructor(socket:WebSocket){
        this.socket = socket
        this.name = ""
        this.id = randomUUID()
        this.score = 0 // 0 points intially when starting the game
    }

    public setName(name: string){
        this.name = name;
    }
}