import { URL } from "./constants"

export const url_builder = (url: string, roomCode: string) => {
    if(url ===  URL.GAME){
        return `/game/${roomCode}`
    }
}