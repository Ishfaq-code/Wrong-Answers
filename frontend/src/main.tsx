import { StrictMode} from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { Home } from './Pages/Home'
import { URL } from './utils/constants'
import Game from './Pages/Game'
import { useSocket } from './hooks/useSocket'


function AppRouter(){
  const socket =  useSocket();

  const router = createBrowserRouter([
      {path:URL.HOME, element:<Home socket={socket}/>},
      {path:URL.GAME, element: <Game socket={socket}/>} 
  ])

return  <RouterProvider router={router} />

}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppRouter />
  </StrictMode>,
)
