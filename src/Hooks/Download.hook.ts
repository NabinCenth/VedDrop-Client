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
    let Response: Response;
try{
    Response= await fetch(`${import.meta.env.VITE_SERVER_URL}/download`,{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body:JSON.stringify({
            pin:pin
        })
    })
    if(Response.status==200){ 
        const blob= await Response?.blob();
        const data={
            fileType:Response.headers.get('Content-Type'),
            fileName:GetFileName(Response.headers.get('Content-Disposition'))||"DownloadedFile",
            fileSize:Response.headers.get('Content-Length')
        }
     console.log('the  content Disposition header',Response.headers.get('Content-Disposition'));
       return {blob, data};
    }
    if (Response.status==404){
        console.error('Invalid Pin');
        return "Invalid Pin";
    }
}catch(error){
   
    console.error('Error occurred while downloading file:', error);
    
}
}