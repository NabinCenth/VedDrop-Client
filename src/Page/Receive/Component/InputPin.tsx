import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Button } from "@/components/ui/button"
import { useState,useContext } from "react"
import { REGEXP_ONLY_DIGITS } from "input-otp"
import {DownloadHook} from "@/Hooks/Download.hook"
import {DownloadContext} from "@/context/DownloadContext"
import { Spinner } from "@/components/ui/spinner"
import {toast} from "sonner"
function InputPin() {
const setSucessPin=useContext(DownloadContext)?.setSucessPin;
const setFileBlob=useContext(DownloadContext)?.setFileBlob;
const setMeta=useContext(DownloadContext)?.setMeta;
  const [buzzKey, setBuzzKey] = useState<number>(0);
const [hasError, setHasError] = useState<Boolean>(false);
const [pin, setPin] = useState<string>("");
const[pinState,setPinState]=useState<"idle"|"loading">("idle");

function handleWrongPin() {
  setPinState("idle");
  setHasError(true);
  setBuzzKey((key) => key + 1);
}
async function handleClick(){
  if(pin.length !== 6){
    toast.error("Please enter a valid 6-digit PIN.");
    handleWrongPin();
    return;
  }
  setPinState("loading");
  const result =await DownloadHook(pin);
 console.log("The Download Result",result);
 if (result &&"status" in result && result?.status=="error"){
  console.log("toast should be called",result?.message);
  toast.error(result?.message || "Invalid Pin");
  handleWrongPin();
  return;
 }
  if (!result) {
   setPinState("idle");
   toast.error("Error occurred while downloading the file.");
   setSucessPin?.("error");
   return;
}
if (result && "blob" in result && "data" in result) {
const{blob,data}=result;
setMeta?.({
  fileName:data.fileName || "DownloadedFile",
  fileType:data.fileType || "application/octet-stream",
  fileSize:data.fileSize || "0"
});
const File=blob;
  if(File){
    setSucessPin?.("success");
    setFileBlob?.(File);
    toast.success("File is ready for download.");
  }else{
    setSucessPin?.("error");
    toast.error("Error occurred while downloading the file.");
  }
}
}
function handleChangePin(value: string) {
  setHasError(false);
  setPin(value);
}
  return (
    <>
    
      <h1 id="receive-title">Enter your PIN</h1>
      <p className="receive-card__description">
        Enter the PIN shared with you to access and download your file.
      </p>

      <div className="receive-card__form">
        <InputOTP
          aria-label="Six-digit PIN"
          autoComplete="one-time-code"
          value={pin}
          onChange={handleChangePin}
          inputMode="numeric"
          maxLength={6}
          pattern={REGEXP_ONLY_DIGITS}
          containerClassName="receive-card__otp"
        >
          <InputOTPGroup className={`receive-card__otp-group
             ${hasError ? 'receive-card__otp-group--error receive-card__otp-group--buzz' : ''}
             `} key={buzzKey}>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
        <p className="receive-card__hint">
          Get your PIN from the sender.
        </p>
        <Button type="button" className="receive-card__continue" onClick={handleClick} disabled={pinState==="loading"}>
          {pinState==="loading" ? <> <Spinner /> Verifying...</> : "Continue"}
        </Button>
      </div>
    </>
  )
}

export default InputPin