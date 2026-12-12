import { useContext, useEffect, useRef, useState } from "react"
import { Check, Copy, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { UploadContext } from "@/context/UploadContext"
import "./PinCard.css"

interface PinCardProps {
  pin?: string
  onSendAnother?: () => void
}

function PinCard({ pin = "482910", onSendAnother }: PinCardProps) {
  const [copied, setCopied] = useState(false)
  const resetTimerRef = useRef<number | null>(null)
  const uploadContext = useContext(UploadContext)

  const normalizedPin = pin.replace(/\D/g, "").slice(0, 6).padEnd(6, "0")
  const digits = normalizedPin.split("")

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current)
      }
    }
  }, [])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(normalizedPin)
      setCopied(true)
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current)
      }
      resetTimerRef.current = window.setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch {
      setCopied(false)
    }
  }

  function handleSendAnother() {
    if (onSendAnother) {
      onSendAnother()
      return
    }
    uploadContext?.setUploadState("idle")
  }

  return (
    <div className="pin-card" data-copied={copied}>
      <p className="pin-card__label">Your sharing PIN</p>
      <div
        className="pin-card__digits"
        role="group"
        aria-label={`6-digit sharing PIN: ${digits.join(" ")}`}
        onClick={handleCopy}
        title="Click to copy PIN"
      >
        {digits.map((digit, index) => (
          <span
            key={index}
            className={
              index === 3
                ? "pin-card__digit pin-card__digit--group-start"
                : "pin-card__digit"
            }
          >
            {digit}
          </span>
        ))}
      </div>

      <div className="pin-card__actions">
        <Button
          type="button"
          className="pin-card__copy-btn"
          data-copied={copied}
          onClick={handleCopy}
        >
          {copied ? (
            <>
              <Check aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy aria-hidden="true" />
              Copy PIN
            </>
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          className="pin-card__reset-btn"
          onClick={handleSendAnother}
        >
          <Upload aria-hidden="true" />
          Send another file
        </Button>
      </div>
    </div>
  )
}

export default PinCard
