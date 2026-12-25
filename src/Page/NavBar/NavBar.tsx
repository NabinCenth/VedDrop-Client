import "./NavBar.css"
import {Link, useLocation} from "react-router"
import { ArrowDownToLine, ArrowUpFromLine } from "lucide-react"
import { Button } from "@/components/ui/button"

function NavBar() {
  const { pathname } = useLocation()

  return (
    <header className="navbar">
      <div className="container-NavBar">
        <img
          src="/Logo/Word-Logo.svg"
          alt="VedDrop"
          className="navbar-logo"
        />
  
        <div className="action-btn" role="group" aria-label="File transfer actions">
          <Link to="/">
            <Button
            aria-label="Send files"
            aria-pressed={pathname === "/"}
            className="nav-action"
            size="lg"
          >
            <ArrowUpFromLine aria-hidden="true" />
            <span className="nav-action-label-full">Send files</span>
            <span className="nav-action-label-compact">Send</span>
          </Button>
          </Link>
         <Link to="/receive"><Button
            aria-label="Receive files"
            aria-pressed={pathname === "/receive"}
            className="nav-action"
            variant="outline"
            size="lg"
          >
            <ArrowDownToLine aria-hidden="true" />
            <span className="nav-action-label-full">Receive files</span>
            <span className="nav-action-label-compact">Receive</span>
          </Button></Link>
        </div>
      </div>
    </header>
  )
}

export default NavBar