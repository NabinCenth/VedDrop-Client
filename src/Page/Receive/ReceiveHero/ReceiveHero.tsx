import DownloadPage from "../Component/DownloadPage"
import InputPin from "../Component/InputPin"
import { useState } from "react"
import "./ReceiveHero.css"
function ReceiveHero() {
  const [sucessPin, setSucessPin] = useState<"idle" | "success" | "error">("idle")
  return (
    <main className="receive-page">
      <section className="receive-card" aria-labelledby="receive-title">
        {sucessPin === "idle" && <InputPin />}
        {sucessPin === "success" && <DownloadPage />}
      </section>
    </main>
  )
}

export default ReceiveHero
