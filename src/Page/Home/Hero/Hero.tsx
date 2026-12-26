import './Hero.css'
import {useRef,useState,useContext} from 'react'
import { UploadContext } from '@/context/UploadContext';
import { Button } from '@/components/ui/button';
import { heroContent } from './Slogan';
import{ArrowUpFromLine} from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import SelectedFile from '../Component/SelectedFile/SelectedFile';
import PinCard from '../Component/PinCard/PinCard';
import {UploadFile} from '@/Hooks/Upload.hook'

export function Hero() {
  const [selectedFile, setSelectedFile]=useState<File | null>(null);
  const [pin,setPin]=useState<string>("");
  const Uploadcontext=useContext(UploadContext);
const handleCancel=()=>{
  if (fileInputRef.current) {
    fileInputRef.current.value = "";
  }
  setSelectedFile(null);
  Uploadcontext?.setUploadState("idle");
}
  const {eyebrow,title,description,slogan}=heroContent[Uploadcontext?.uploadState || 'idle'];
  
  const fileInputRef = useRef<HTMLInputElement>(null);

   function handleFile(file: File) {
    console.log("From the function",file);
    setSelectedFile(file);
    //testing the upload state change
    Uploadcontext?.setUploadState("selected");

  }
  //event listners
function handleDragOver(e: React.DragEvent){
    if (!e.dataTransfer.types.includes('Files')) {
      return;
    }
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
  
  }
  function handleDrop(e: React.DragEvent) {
    e.currentTarget.classList.remove('drag-over');
    if (!e.dataTransfer.types.includes('Files')) {
    return;
    }
    e.preventDefault();
    const files = e.dataTransfer.files;

    if(files.length<=0){
      return;
  }
  handleFile(files[0]);
  console.log(files);

  
}
function handleDragLeave(e: React.DragEvent) {
  e.currentTarget.classList.remove('drag-over');
}
function handleSelectFile(e: React.ChangeEvent<HTMLInputElement>) {
  const files = e.target.files;
  if (files){
    handleFile(files[0]);
  }
}
  async function handleUpload() { 
    Uploadcontext?.setUploadState("uploading");
const pincode=await UploadFile(selectedFile as File);
if(pincode){
  Uploadcontext?.setUploadState("success");
  setPin(pincode);
}
 
}
  return (
    <main>
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">{eyebrow}</p>

          <h1>{title}</h1>

          <p className="hero__description">
            {description}
          </p>

          <p className="hero__slogan">{slogan}</p>
        </div>

        <div className={`hero__upload-card${Uploadcontext?.uploadState === "success" ? " hero__upload-card--success" : ""}`} >
          <input type="file" ref={fileInputRef} onChange={handleSelectFile}hidden></input>
        { Uploadcontext?.uploadState === "success" && selectedFile ? (
  <PinCard onSendAnother={handleCancel} pin={pin} />
) :selectedFile &&
  (Uploadcontext?.uploadState === "selected" ||
    Uploadcontext?.uploadState === "uploading") ? 
 <> 
     <div className="mt-4">
  <SelectedFile
    handleSelectedFile={selectedFile}
    handleCancel={handleCancel}
    uploadstate={Uploadcontext?.uploadState || "idle"}
  />
</div>
        <div className="mt-5 flex justify-center">
          <Button className="upload-submit-button h-11 w-fit rounded-xl px-6" onClick={handleUpload}  disabled={Uploadcontext?.uploadState === "uploading"}
      >
           { Uploadcontext?.uploadState === "uploading" ? <><Spinner className="size-4 animate-spin" /> Uploading... </> : <> <ArrowUpFromLine className="size-4" /> Upload file </> }
            
          </Button>
        </div>
        </>:
        <div className="upload-dropzone" onDragOver={handleDragOver} onDrop={handleDrop} onDragLeave={handleDragLeave}>
          <p>Drop your file here</p>
          <span>or</span>
          <Button onClick={() => { fileInputRef.current?.click() } } >Choose file</Button>
          <small>Maximum file size: 50 MB</small>
        </div>}
        </div>
      </section>
    </main>
  );
}