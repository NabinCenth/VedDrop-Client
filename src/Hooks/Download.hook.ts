import GetFileName from "../utils/FileName";
type DownloadResponse={
    blob:Blob,
    data:{
        fileType:string | null,
        fileName:string,
        fileSize:string | null
    },
    
}
type DownloadError={
    status?: string;
    message?: string|"Invalid Pin";
    code?: string;
}
export async function DownloadHook(pin: string):Promise<DownloadResponse | DownloadError | undefined> {
    let res: Response;
try{
    res= await fetch(`${import.meta.env.VITE_SERVER_URL}/download`,{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body:JSON.stringify({
            pin:pin
        })
    })
    console.log('The response from server',res);
    if(res.ok){ 
        const blob= await res?.blob();
        const data={
            fileType:res.headers.get('Content-Type'),
            fileName:GetFileName(res.headers.get('Content-Disposition'))||"DownloadedFile",
            fileSize:res.headers.get('Content-Length')
        }
     console.log('the  content Disposition header',res.headers.get('Content-Disposition'));
       return {blob, data};
    }
    if (!res.ok) {
        const errorData: { status?: string; message?: string; code?: string } = await res.json();
        
        console.error("Download request failed:", errorData.message ?? res.statusText);
        if (errorData.code === "INVALID_PIN") {
            return errorData;
        }
        return undefined;
    }
}catch(error){
   console.log("error from the catch block")
    console.error('Error occurred while downloading file from server:', error);
    
}
}