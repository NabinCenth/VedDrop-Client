import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { UploadProvider } from './context/UploadContext.tsx'
import{BrowserRouter} from "react-router"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <UploadProvider>
        <App />
      </UploadProvider>
    </BrowserRouter>
  </StrictMode>,
)
