import NameInput from '@/components/NameInput';
import Room from '@/components/Room';
import { SOCKET_EVENTS } from '@/utils/constants';
import { type RoomType, type GameProps } from '@/utils/types'
import { useEffect, useState } from 'react'
import { useLocation, useParams } from 'react-router'

const Game = ({socket} : GameProps) => {
  const location = useLocation();
  const { roomId } = useParams();
  const [room, setRoom] = useState<RoomType | null>(null)
  const [name, setName] = useState(
    (location.state as { name?: string })?.name ?? ""
  );
  const [joined, setJoined] = useState<boolean>(false);


  const handleName = () => {
    setJoined(true)
  }


  useEffect(() => {
    if(!socket || socket.readyState == WebSocket.CONNECTING){
      return
    }
    if(!name || name==""){
      return;
    }

    if(!room){
      socket.send(
        JSON.stringify({
          type: SOCKET_EVENTS.JOIN_ROOM,
          payload:{
            gameId: roomId,
            name: name,
          }
        })
      )

      socket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if(data.type == SOCKET_EVENTS.FAIL_JOIN_ROOM_FULL){
          alert(data.payload)
        }
        else if(data.type == SOCKET_EVENTS.FAIL_JOIN_ROOM_FULL){
          alert(data.payload)
        }
        else if(data.type == SOCKET_EVENTS.PLAYER_EXIST_ROOM || data.type == SOCKET_EVENTS.SUCCESS_JOIN_ROOM){
          setRoom(data.payload)
        }
      }
    }



  }, [room, socket, joined])

  return (
    <div>
      {!room ? <NameInput 
              input={name} 
              setInput={setName} 
              handleSubmit={handleName} 
              /> : <Room room={room} />}
    </div>
  )
}

export default Game