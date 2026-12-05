import './Hero.css'
import {useRef,useContext} from 'react'
import { UploadContext } from '@/context/UploadContext';
import { Button } from '@/components/ui/button';
import { heroContent } from './Slogan';
export function Hero() {
  const Uploadcontext=useContext(UploadContext);
  Uploadcontext?.uploadState
  const {eyebrow,title,description,slogan}=heroContent[Uploadcontext?.uploadState || 'idle'];
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  //  function handleFile(file: File) {
    

  // }
  //event listners
function handleDragOver(e: React.DragEvent){
  e.preventDefault();
  e.currentTarget.classList.add('drag-over');
  
}
function handleDrop(e: React.DragEvent) {
  e.preventDefault();
  const files = e.dataTransfer.files;
  console.log(files);
  e.currentTarget.classList.remove('drag-over');
  
}
function handleDragLeave(e: React.DragEvent) {
  e.preventDefault();
  e.currentTarget.classList.remove('drag-over');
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

        <div className="hero__upload-card" >
          <input type="file" ref={fileInputRef} hidden></input>
          <div className="upload-dropzone" onDragOver={handleDragOver} onDrop={handleDrop} onDragLeave={handleDragLeave}>
            <p>Drop your file here</p>
            <span>or</span>
            <Button onClick={() => fileInputRef.current?.click()}>Choose file</Button>
            <small>Maximum file size: 50 MB</small>
          </div>
        </div>
      </section>
    </main>
  );
}