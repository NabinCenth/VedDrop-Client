import InputPin from "../Component/InputPin"
import ReceivedFile from "../Component/ReceivedFile"

import "./ReceiveHero.css"
function ReceiveHero() {
  return (
    <main className="receive-page">
      <section className="receive-card" aria-labelledby="receive-title">
{/* <InputPin /> */}
      <ReceivedFile />
      </section>
    </main>
  )
}

export default ReceiveHero
