import NameInput from "@/components/NameInput"
import { SOCKET_EVENTS, URL} from "@/utils/constants"
import type { GameProps } from "@/utils/types"
import { url_builder } from "@/utils/util"
import { useState } from "react"
import { useNavigate } from "react-router"

export const Home = ({socket}: GameProps) => {
  const [name, setName] = useState("")
  const navigate = useNavigate();
  

  const handleCreate = () => {
    if(!socket || socket.readyState == WebSocket.CONNECTING){
      return;
    }

    socket.send(JSON.stringify({
       type:SOCKET_EVENTS.CREATE_ROOM,
       payload:{
         name: name
       }
    }))

    socket.onmessage = (event) => {
      let message: string;

      if (typeof event.data === "string") {
          message = event.data;
      } else if (event.data instanceof ArrayBuffer) {
          // Convert ArrayBuffer to string
          message = new TextDecoder().decode(event.data);
      } else {
          // Handle other types if needed
          return;
      }

      const data = JSON.parse(message);    
      if(data.type == SOCKET_EVENTS.SUCCESS_CREATE_ROOM){
        const URL_BUILD = url_builder(URL.GAME, data.payload);
        if(URL_BUILD){
          navigate(URL_BUILD, {state: {name}})
        }
      }    
    }

  }
 

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8">
      {/* Game Title */}
      <div className="mb-12 text-center">
        <h1 className="text-6xl font-bold text-primary mb-4 tracking-wide">
          Wrong Answers!
        </h1>
        <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full"></div>
      </div>

      {/* Name Input Section */}
      <div className="mb-12">
        <NameInput 
          input={name}
          setInput={setName}
          handleSubmit={handleCreate}
        />
      </div>

      {/* Rules Box */}
      <div className="max-w-md w-full">
        <div className="bg-card border-2 border-border rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold text-card-foreground mb-4 text-center">
            How to Play
          </h2>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <p className="text-card-foreground text-sm leading-relaxed">
                Get texted a question
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <p className="text-card-foreground text-sm leading-relaxed">
                Answer Question
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <p className="text-card-foreground text-sm leading-relaxed">
                Debate who is the imposter!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
