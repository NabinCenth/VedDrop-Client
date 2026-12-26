import GetFileName from "../utils/FileName";
type DownloadResponse={
    blob:Blob,
    data:{
        fileType:string | null,
        fileName:string,
        fileSize:string | null
    },
    
}
export async function DownloadHook(pin: string):Promise<DownloadResponse | "Invalid Pin" | undefined> {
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
    if(res.status==200){ 
        const blob= await res?.blob();
        const data={
            fileType:res.headers.get('Content-Type'),
            fileName:GetFileName(res.headers.get('Content-Disposition'))||"DownloadedFile",
            fileSize:res.headers.get('Content-Length')
        }
     console.log('the  content Disposition header',res.headers.get('Content-Disposition'));
       return {blob, data};
    }
    if (res.status==404){
        console.error('Invalid Pin');
        return "Invalid Pin";
    }
}catch(error){
   
    console.error('Error occurred while downloading file:', error);
    
}
}