import { useEffect, useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './Layout/Layout'

import Home from './Pages/Home'
import Info from './Pages/Info'

function App() {
  
 

  return (
    <>
      <BrowserRouter>
          <Routes>
          
              <Route path="/" element={<Layout />}>
                <Route index={true} element={<Home />}/>
                <Route path='/info' element={<Info />}/>
              </Route>

              
          </Routes>      
      </BrowserRouter>
    </>
  )
}

export default App
