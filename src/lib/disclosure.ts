/** The slim concept notice belongs on Home; the full disclosure remains in every footer. */
export function shouldShowConceptNotice(pathname: string): boolean {
  return pathname === "/";
}