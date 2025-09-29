import { WebSocket } from "ws"
import { Player } from "./Player.js"
import { Room } from "./Room.js"
import { SOCKET_EVENTS } from "./Constants.js"
import { broadcast } from "./Utils.js"

export class GameManager{
    private rooms: Room[]
    private players: Player[]

    constructor(){
        this.rooms = []
        this.players = []
    }

    addPlayer(player: Player){
        this.players.push(player)
        this.addHanlder(player) 
    }

    removePlayer(player: Player){
        // Removing players
        this.rooms.forEach((room) => {
            if(room.checkPlayer(player)){
                room.removePlayer(player);
                room.broadcastAll();
            }
        })

    }

    private addHanlder(player: Player){
        // Init Game -> Check if game can be started / Only Host
        // Join a room
        // Leave a room -> Leave server essentially 
        // Get answer?
        // Get vote? 
        player.socket.on("message", (data) => {
            const message = JSON.parse(data.toString())
            if(message.type === SOCKET_EVENTS.CREATE_ROOM){
                player.setName(message.payload.name);
                const newRoom = new Room(player);
                this.rooms.push(newRoom) // Push the new room in the rooms which will be used to create the room
                broadcast(player.socket, SOCKET_EVENTS.SUCCESS_CREATE_ROOM, newRoom.gameId);
            }
            else if(message.type === SOCKET_EVENTS.JOIN_ROOM){
                const room = this.rooms.find(room => room.gameId == message.payload.gameId)
                if(!room){
                    // Send message saying room doesn't exist!
                    broadcast(player.socket, SOCKET_EVENTS.FAIL_JOIN_ROOM_CODE, "Room doesn't exist!")
                    return;
                }
                // Check if player is in this room
                if(room?.checkPlayer(player)){
                    // Send back the room
                    broadcast(player.socket, SOCKET_EVENTS.PLAYER_EXIST_ROOM, room)
                }
                else if(room.checkPlayerCountMax()){
                    player.setName(message.payload.name)
                    room.addPlayer(player)
                    room.broadcastAll();
                }
                
            }
            else if(message.type == SOCKET_EVENTS.INIT_GAME){
                // Game init 
                const room = this.rooms.find(room => room.gameId == message.payload.gameId)
                if(!room){
                    return "Trying to start a non-existing game?"
                }

                if(!room.checkPlayerCountMin()){
                    // Broadcast that we don't have enough players to start
                    return 
                }

                // We can initialzie the game then
                // We should intialize how many rounds are being played 





            }
            
        })
    }



}