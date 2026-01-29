import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Servis from './pages/Servis'
import About from './pages/About'
import Navbar from './Components/Navbar'

export default function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/servis' element={<Servis/>}/>
        <Route path='*'>Bunday sahifa mavjud emas</Route>
      </Routes>
    </div>
  )
}
