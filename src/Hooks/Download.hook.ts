import GetFileName from "../utils/FileName";
export async function DownloadHook(pin: string) {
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
}catch(error){
    console.error('Error occurred while downloading file:', error);
    
}
}