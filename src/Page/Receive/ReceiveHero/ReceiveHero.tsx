import DownloadPage from "../Component/DownloadPage"
import InputPin from "../Component/InputPin"
import { useContext } from "react"
import "./ReceiveHero.css"
import { DownloadContext } from "@/context/DownloadContext";
function ReceiveHero() {
  const sucessPin=useContext(DownloadContext)?.sucessPin;
 
  return (
    <main className="receive-page">
      <section className="receive-card" aria-labelledby="receive-title">
        {(sucessPin === "idle"||sucessPin === "error") && <InputPin />}
        {sucessPin === "success" && <DownloadPage />}
      </section>
    </main>
  )
}

export default ReceiveHero
