export const GAME_STATUS = {
    WAITING: "Waiting for game to start",
    PLAYING: "Playing the game!",
    ENDED: "Game ended"
}

export const SOCKET_EVENTS = {
    CREATE_ROOM: "create_room",
    JOIN_ROOM: "join_room",
    INIT_GAME: "init_game",
    LEAVE_ROOM: "leave_room",
    SUCCESS_CREATE_ROOM: "create_room_success",
    SUCCESS_JOIN_ROOM: "join_room_success",
    FAIL_JOIN_ROOM_CODE: "join_room_fail_code",
    FAIL_JOIN_ROOM_FULL: "join_room_fail_full",
    PLAYER_EXIST_ROOM: "player_exist_room",
}


export const QUESTIONS = [
    ["A", "B", "C"],
    ["D", "E", "F"]
]

