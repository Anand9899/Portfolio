import { useCallback, useEffect, useRef, useState } from 'react'

const TOAST_DURATION_MS = 3500

/**
 * Displays transient status toast notifications with proper timer cleanup
 * so consecutive calls replace rather than prematurely dismiss newer alerts.
 */
export function useToast(durationMs: number = TOAST_DURATION_MS) {
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const timerRef = useRef<number | null>(null)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const showToast = useCallback(
    (msg: string) => {
      clearTimer()
      setToastMessage(msg)
      timerRef.current = window.setTimeout(() => {
        setToastMessage(null)
        timerRef.current = null
      }, durationMs)
    },
    [clearTimer, durationMs]
  )

  useEffect(() => clearTimer, [clearTimer])

  return { toastMessage, showToast }
}
