import './App.css'
import NavBar from './Page/NavBar/NavBar'
import  {Hero}  from './Page/Home/Hero/Hero'
import ReceiveHero from './Page/Receive/ReceiveHero/ReceiveHero'
import { Routes, Route } from 'react-router'
import { Toaster } from './components/ui/sonner'
function App() {

  return (
    <>
      <NavBar  />
      <Routes>
        <Route path="/" element={<Hero />} />
          <Route path="/receive" element={<ReceiveHero />} />
      </Routes>
      <Toaster />
     
    </>
  )
}

export default App
