import {useState} from "react"
import "./NavBar.css"
import { ArrowDownToLine, ArrowUpFromLine } from "lucide-react"
import { Button } from "@/components/ui/button"
type Action = "send" | "receive"

function NavBar() {
  const [isActive, setIsActive] = useState<Action>("send")

  return (
    <header className="navbar">
      <div className="container-NavBar">
        <h1>VedDrop</h1>
        <div className="action-btn" role="group" aria-label="File transfer actions">
          <Button
            aria-label="Send files"
            aria-pressed={isActive === "send"}
            className="nav-action"
            onClick={() => setIsActive("send")}
            size="lg"
          >
            <ArrowUpFromLine aria-hidden="true" />
            <span className="nav-action-label-full">Send files</span>
            <span className="nav-action-label-compact">Send</span>
          </Button>
          <Button
            aria-label="Receive files"
            aria-pressed={isActive === "receive"}
            className="nav-action"
            onClick={() => setIsActive("receive")}
            variant="outline"
            size="lg"
          >
            <ArrowDownToLine aria-hidden="true" />
            <span className="nav-action-label-full">Receive files</span>
            <span className="nav-action-label-compact">Receive</span>
          </Button>
        </div>
      </div>
    </header>
  )
}

export default NavBar