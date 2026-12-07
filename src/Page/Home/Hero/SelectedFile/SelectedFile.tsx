import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { FileImageIcon,XIcon } from "lucide-react";
import FileNamCal from "@/utils/NameCal";
import {calculateSize} from "@/utils/SizeCal"
interface File {
    handleSelectedFile: globalThis.File | null;
    handleCancel: () => void;
}
function SelectedFile({handleSelectedFile,handleCancel}:File) {
 
     const File= handleSelectedFile;
      const iconName= FileNamCal(File?.name??'').iconName;
     const size=calculateSize(File?.size ?? 0);
  console.log("From the component",File)
  console.log("From the component",iconName)
  return (
   
   <>
    <Attachment state="idle" className="w-full">
        <AttachmentMedia>
          <FileImageIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>{File?.name}</AttachmentTitle>
          <AttachmentDescription> 
             <span className="text-[#777970]">{size}</span>
  <span className="mx-1 text-[#777970]">·</span>
  <span className="text-[#9EAF94]">Ready to upload</span>
             </AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove selected-file.pdf" onClick={handleCancel}>
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
   </>
  )
}

export default SelectedFile