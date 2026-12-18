import ReceivedFile from "./ReceivedFile"
import {Button} from "@/components/ui/button"
import { Download} from "lucide-react"

function DownloadPage() {
  return (
    <div className="download-page">
      <header className="download-page__header">
        <h1 id="receive-title">Download your file</h1>
        <p className="receive-card__description">
          Your file is ready. Download it before it expires.
        </p>
      </header>

      <div className="download-page__file">
        <ReceivedFile />
      </div>

      {/* <div className="download-page__expiry" role="status">
        <Clock3 aria-hidden="true" />
        <span>Expires in</span>
        <strong>12h 35m</strong>
      </div> */}

      <Button type="button" className="download-page__button">
        <Download aria-hidden="true" />
        Download
      </Button>
    </div>
  )
}

export default DownloadPage