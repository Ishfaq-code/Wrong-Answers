
export interface GameProps{
    socket: WebSocket | null
}

export interface Player{
    socket: WebSocket,
    name: string,
    id: string,
    score: number
}

export interface RoomType{
    gameId: string,
    players: Player[],
    host: Player,
    gameStatus: string,
    minPlayers: number,
    maxPlayers: number
}