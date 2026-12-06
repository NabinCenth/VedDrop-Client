import { createContext, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react'

type UploadState = "idle" | "selected" | "uploading" | "success" | "error";
type UploadContextValue = {
    uploadState: UploadState
    setUploadState: Dispatch<SetStateAction<UploadState>>
}

export const UploadContext = createContext<UploadContextValue | null>(null);
export const UploadProvider = ({children}: {children?: ReactNode}) => {
    const [uploadState,setUploadState] = useState<UploadState>("idle");
    return(
        <UploadContext.Provider value={{uploadState,setUploadState}}>
{
    children
}
        </UploadContext.Provider>
        )
 }
