import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Button } from "@/components/ui/button"

import { REGEXP_ONLY_DIGITS } from "input-otp"
function InputPin() {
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
            inputMode="numeric"
            maxLength={6}
            pattern={REGEXP_ONLY_DIGITS}
            containerClassName="receive-card__otp"
          >
            <InputOTPGroup className="receive-card__otp-group">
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
          <Button type="button" className="receive-card__continue">
            Continue
          </Button>
        </div>
   </>
  )
}

export default InputPin