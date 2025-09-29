import type { Player } from '@/utils/types'
import React from 'react'

type PlayerProp = {
    player: Player
}

const PlayerCard: React.FC<PlayerProp> = ({player}) => {
  return (
    <div className={`max-w-sm w-full rounded-2xl p-6 shadow-lg bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700`}>
<p className="text-base leading-relaxed text-gray-800 dark:text-gray-100">{player.name}</p>
</div>
  )
}

export default PlayerCard