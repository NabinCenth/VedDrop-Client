import { createContext, useState } from "react";
type FileMeta={
    fileName:string,
    fileSize:string,
    fileType:string
}
type DownloadContextValue={
    meta:FileMeta | null,
    setMeta:React.Dispatch<React.SetStateAction<FileMeta | null>>
    sucessPin: "idle" | "success" | "error",
    setSucessPin:React.Dispatch<React.SetStateAction<"idle" | "success" | "error">>
    FileBlob:Blob | null,
    setFileBlob:React.Dispatch<React.SetStateAction<Blob | null>>
}
export const DownloadContext = createContext<DownloadContextValue | null>(null )

export function DownloadContextProvider({children}: {children?: React.ReactNode}) {
    const [meta,setMeta]=useState<FileMeta | null>(null);
     const [sucessPin, setSucessPin] = useState<"idle" | "success" | "error">("idle")
     const [FileBlob,setFileBlob]=useState<Blob | null>(null)
    
    return(
        <DownloadContext.Provider value={{meta,setMeta,sucessPin,setSucessPin,FileBlob, setFileBlob}}>
        { children}
        </DownloadContext.Provider>
    )
}
