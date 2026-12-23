import React from 'react'
import { Routes,Route } from 'react-router'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Homepage from './pages/Homepage'
import Error from "./pages/Error"

const App = () => {
  return (
    <>
        <Routes>
          <Route path='/' element={<Homepage/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path="*" element={<Error/>}/>
        </Routes>
    </>
  )
}

export default App