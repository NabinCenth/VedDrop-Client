import './App.css'
import NavBar from './Page/NavBar/NavBar'
import  {Hero}  from './Page/Home/Hero/Hero'
import ReceiveHero from './Page/Receive/ReceiveHero/ReceiveHero'
import { Routes, Route } from 'react-router'
function App() {

  return (
    <>
      <NavBar  />
      <Routes>
        <Route path="/" element={<Hero />} />
          <Route path="/receive" element={<ReceiveHero />} />
      </Routes>
     
    </>
  )
}

export default App
