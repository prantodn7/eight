import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router-dom'
import { router } from './Component/Route/Router.jsx'
import Listprovaider from './Component/Route/Listprovaider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Listprovaider>
      <RouterProvider router={router}></RouterProvider>
    </Listprovaider>
  </StrictMode>,
)
