/** Replaces the current entry, so the back button does not return here and leave again. */
export function leaveFor(url: string) {
  window.location.replace(url)
}
