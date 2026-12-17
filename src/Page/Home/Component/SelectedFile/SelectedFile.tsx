import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import {  File,
  FileArchive,
  FileAudio,
  FileCode,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileVideo,
  XIcon } from "lucide-react";
import FileNamCal from "@/utils/NameCal";
import {calculateSize} from "@/utils/SizeCal"
interface File {
    handleSelectedFile: globalThis.File | null;
    handleCancel: () => void;
    uploadstate: "idle" | "selected" | "uploading" | "success";
}
function SelectedFile({handleSelectedFile,handleCancel,uploadstate}:File) {
 
     const SelectedFile= handleSelectedFile;
     const uploadState = uploadstate;
     const iconMap = {
  File,
  FileArchive,
  FileAudio,
  FileCode,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileVideo,
};
     const iconName = FileNamCal(SelectedFile?.name ?? "").iconName;
     const Icon= iconMap[iconName as keyof typeof iconMap] || iconMap["File" as keyof typeof iconMap];
     const size=calculateSize(SelectedFile?.size ?? 0);
  console.log("From the component",SelectedFile)
  console.log("From the component",Icon)
  const attachmentState: "idle" | "uploading" | "done" =
    uploadState === "uploading"
      ? "uploading"
      : uploadState === "success"
        ? "done"
        : "idle";

  return (
   
   <>
    <Attachment state={attachmentState} className="w-full">
        <AttachmentMedia>
       <Icon/>
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>{SelectedFile?.name}</AttachmentTitle>
          <AttachmentDescription> 
             <span className="text-[#777970]">{size}</span>
  <span className="mx-1 text-[#777970]">·</span>
  <span className="text-[#9EAF94]">Ready to upload</span>
             </AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
            {uploadState !== "uploading" ?
            <AttachmentAction aria-label="Remove selected-file.pdf" onClick={handleCancel}>
                <XIcon /> 
            </AttachmentAction>: null}
        </AttachmentActions>
      </Attachment>
   </>
  )
}

export default SelectedFile