// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import './index.css'
// import { useEffect } from 'react'
import { Routes,Route,Link } from "react-router-dom"
import UserSignup from "./pages/UserSignup"
import UserSignin from "./pages/UserSignin"
import HomePage from "./pages/HomePage"
import Navbar from './components/navbar'

// inside <Routes> …



function App() {
  return (
    
    <div className='bg-purple-600 h-screen font-serif  text-2xl '>
    <div className='text-white'>
    <Navbar></Navbar>
    <Routes  >
  <Route path='/' element={<HomePage/>}/>
  <Route path='/signup' element={<UserSignup/>}/>
  <Route path='/signin' element={<UserSignin/>}/>
  
  {/* <Route path="/test" element={<TestApi />} /> */}
  </Routes>
  </div>
    </div>
  );
}

export default App;
