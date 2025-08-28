import { useState } from 'react';
import myLogo from './assets/favicon.png';
// 1. Import Routes and Route along with BrowserRouter
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from '/src/components/Navbar/Navbar.jsx';
import Hero from './pages/Hero/Hero';
import Home from "./pages/HomePage/Home";

function App() {
  return (
    // 2. Use the name "Router" (the alias you defined) or change the import
    <Router> 
      <Routes>
        <Route path='/' element={<Home/>} />
        {/* You can add more routes here later */}
        {/* <Route path='/about' element={<About/>} /> */}
      </Routes>
    </Router>
  )
}

export default App;