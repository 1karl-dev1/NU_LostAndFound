import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './Components/NavBar'
import Home from './Components/Home'
import LostAndFound from './Pages/LostAndFound'
import { AccessAlarm, ThreeDRotation } from '@mui/icons-material';
import {Routes, Route, createBrowserRouter, createRoutesFromElements, RouterProvider} from 'react-router-dom'
import RootLayout from './Components/RootLayout'


function App() {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<RootLayout/>}>
          <Route index element={<Home/>}/>
          <Route path='lostandfound' element={<LostAndFound/>}/>
      
      
      </Route>
    )
  )


  return(
   <RouterProvider router={router}/>
  )
}

export default App
