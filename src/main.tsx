import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { UploadProvider } from './context/UploadContext.tsx'
import{BrowserRouter} from "react-router"
import { DownloadContextProvider } from './context/DownloadContext'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <DownloadContextProvider>
        <UploadProvider>
          <App />
        </UploadProvider>
      </DownloadContextProvider>
    </BrowserRouter>
  </StrictMode>,
)
