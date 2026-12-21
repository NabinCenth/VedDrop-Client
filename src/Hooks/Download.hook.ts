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
       return blob;
    }
}catch(error){
    console.error('Error occurred while downloading file:', error);
    
}
}