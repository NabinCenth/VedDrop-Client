import ReceivedFile from "./ReceivedFile"
import {Button} from "@/components/ui/button"
import { Download} from "lucide-react"
import {useContext} from "react"
import { DownloadContext } from "@/context/DownloadContext"
function DownloadPage() {
 const FileBlob=useContext(DownloadContext)?.FileBlob;
 const meta=useContext(DownloadContext)?.meta;
     const handleDownload=(File:Blob)=>{
      console.log('The meta',meta);
        const url= window.URL.createObjectURL(File);
        const a=document.createElement("a");
        a.href=url;
        a.download=meta?.fileName || "downloaded_file";
        a.click();
        a.remove();
         setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);

    }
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

     

      <Button type="button" className="download-page__button" onClick={()=>{handleDownload(FileBlob as Blob)}}>
        <Download aria-hidden="true" />
        Download
      </Button>
    </div>
  )
}

export default DownloadPage