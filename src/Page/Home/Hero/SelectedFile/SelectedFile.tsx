import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"

interface File {
    handleSelectedFile: globalThis.File | null;
}
function SelectedFile({handleSelectedFile}:File) {
     const File= handleSelectedFile;
  console.log("From the component",File)
  return (
   
   <>
    <Attachment state="idle" className="w-full">
        <AttachmentMedia>

        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>{File?.name}</AttachmentTitle>
          <AttachmentDescription>Ready to upload</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove selected-file.pdf">
           
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
   </>
  )
}

export default SelectedFile