import React from 'react'
import Header from './components/Header'
import Home from './pages/Home'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import About from './pages/About'
import Brand from './pages/Brand'
import Contact from './pages/Contact'

function App() {
  return (
    <>
      <Header />
      {/* saare route ko group karta hai */}
      <Routes>
        {/* har path ke liye ek component dikhata hai  */}
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/brand' element={<Brand />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
