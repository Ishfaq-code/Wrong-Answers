import { GAME_STATUS, SOCKET_EVENTS } from "./Constants.js";
import { Player } from "./Player.js"
import { randomUUID } from 'crypto';
import { broadcast } from "./Utils.js";



export class Room{
    public gameId: string // This is the game code/link at the URL players will use to join
    private players: Player[] // Array of all the players in the game
    public host: Player // Host of the lobby
    public gameStatus: string // Current status of the game
    public minPlayers: number 
    public maxPlayers: number

    constructor(host: Player, gameID?: string) {
        this.gameId = gameID || randomUUID().slice(0, 6)
        this.host = host
        this.players = [host] // Only host to start
        this.minPlayers = 3
        this.maxPlayers = 8
        this.gameStatus = GAME_STATUS.WAITING
    }

   checkPlayer(player: Player){
        if(this.players.includes(player)){
            return true
        }
        return false
   }

   checkPlayerCountMax(){
        return this.players.length < this.maxPlayers
   }

   checkPlayerCountMin(){
        return this.players.length >= this.minPlayers
   }

   addPlayer(player: Player){
        if(this.checkPlayerCountMax()){
            this.players.push(player)
        }
   }

   removePlayer(player: Player){
        if(this.players.length > 0){
            this.players = this.players.filter((currPlayer) => currPlayer != player)
        }
   }

   broadcastAll(){
        this.players.forEach((player: Player)=>{
            broadcast(player.socket, SOCKET_EVENTS.SUCCESS_JOIN_ROOM, this)
        } )
   }
    
}