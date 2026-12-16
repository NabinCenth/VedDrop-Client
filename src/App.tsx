import './App.css'
import NavBar from './Page/NavBar/NavBar'
import  {Hero}  from './Page/Home/Hero/Hero'
import ReceiveHero from './Page/Receive/ReceiveHero/ReceiveHero'
import { Routes, Route,useNavigate } from 'react-router'
import { useState } from 'react'
function App() {
  const navigate = useNavigate();
 const[isActive,setIsActive]=useState<"send"|"receive">("send");
function handleNav(Active:"send"|"receive"){
  setIsActive(Active);
  if(Active==="send"){
    navigate("/");
  }else if(Active==="receive"){
    navigate("/receive");
  }

}
  return (
    <>
      <NavBar onNav={handleNav} />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/receive" element={<ReceiveHero />} />
      </Routes>
     
    </>
  )
}

export default App
