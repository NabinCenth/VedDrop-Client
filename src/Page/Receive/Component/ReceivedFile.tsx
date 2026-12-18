import { CircleCheck, FileTextIcon } from "lucide-react"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"

function ReceivedFile() {
  return (
    <>
      <Attachment state="done" className="w-full text-left">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>market-research.pdf</AttachmentTitle>
          <AttachmentDescription >
             <span className="text-[#777970]">13 KB</span>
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