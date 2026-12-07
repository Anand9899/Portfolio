/**
 * Writes text to the system clipboard when supported by the browser context.
 * Returns true if the copy succeeded cleanly.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (!navigator.clipboard?.writeText) {
    return false
  }
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
