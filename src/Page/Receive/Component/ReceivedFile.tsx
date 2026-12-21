import { CircleCheck, FileTextIcon } from "lucide-react"
import {DownloadContext} from "@/context/DownloadContext"
import { useContext } from "react"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import {calculateSize} from "@/utils/SizeCal"
function ReceivedFile() {
  const FileMeta = useContext(DownloadContext)?.meta;
  const size=calculateSize(Number(FileMeta?.fileSize ?? 0));
  return (
    <>
      <Attachment state="done" className="w-full text-left">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>{FileMeta?.fileName|| "unknown0"}</AttachmentTitle>
          <AttachmentDescription >
             <span className="text-[#777970]">{size}</span>
               <span className="mx-1 text-[#777970]">·</span>
  <span className="text-[#9EAF94]">PDF document</span>
          </AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="File ready">
            <CircleCheck className="size-4 text-green-300" aria-hidden="true" />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    </>
  )
}

export default ReceivedFile
// pin for testing 774038