
export async function UploadFile(file: File) {
const Url=import.meta.env.VITE_SERVER_URL;
const Data={
    "fileName": file.name,
    "fileType": file.type,
    "fileSize": file.size,
}
try{
    const initResponse: Response = await fetch(`${Url}/init`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(Data),
    });
    if(initResponse.status == 200){
        const initData = await initResponse.json();
        console.log('Upload initialized successfully:', initData['upload-url']);
        try{
            const uploadResponse: Response= await fetch(initData['upload-url'], {
                method: 'PUT',
                headers:{
                     "Content-Type": file.type,
            "Content-Disposition":'attachment'
                },
                body: file,
            });
            try{
                const completeResponse: Response= await fetch(`${Url}/complete`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body:JSON.stringify({
                        uploadId:initData['uploadId'],
                        fileSize:file.size
                    })
                }); }

                 catch(error){
                    console.error('Error occurred while completing upload:', error);
                }
                    
           
        }
        catch(error){
            console.error('Error occurred while uploading file:', error);
        }
}
}
catch(error){
    console.error('Error occurred while uploading file:', error);
}

}