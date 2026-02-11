
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import { useMemo } from 'react'
import RouteurBuilder from './App.routeur'

function App() {
  
const routes = useMemo(()=> RouteurBuilder(), [])
  return (
    <>
      <RouterProvider router={createBrowserRouter(routes)}></RouterProvider>
    </>
  )
}

export default App
