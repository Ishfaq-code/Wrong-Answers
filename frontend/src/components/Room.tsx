import type { Player, RoomType } from '@/utils/types'
import React from 'react'
import PlayerCard from './PlayerCard'

type RoomProp = {
    room: RoomType
}


const Room: React.FC<RoomProp> = ({room}) => {
  return (
    <div className=''>{room.players.map((player: Player) =>(
        <PlayerCard player={player} />
    ))}</div>
  )
}

export default Room