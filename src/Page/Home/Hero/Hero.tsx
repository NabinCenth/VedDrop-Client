import './Hero.css'
import {useRef} from 'react'
import { Button } from '@/components/ui/button';
export function Hero() {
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
          <p className="hero__eyebrow">Private file sharing</p>

          <h1>Share files. Simply.</h1>

          <p className="hero__description">
            Send files privately with a simple PIN.
          </p>

          <p className="hero__slogan">Less friction. More sharing.</p>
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