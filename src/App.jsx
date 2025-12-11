import React from 'react'
import { Routes, Route } from "react-router-dom";
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import AlltodoList from './pages/AlltodoList.jsx';
import Addtask from './pages/Addtask.jsx';
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx' 

const App = () => {
  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/alltodolist' element={<AlltodoList />} />
      <Route path='/addtask' element={<Addtask />} />
    </Routes>
    <Footer/>
    </>
  )
}

export default App
