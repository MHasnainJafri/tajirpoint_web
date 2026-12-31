/** The Google Play triangle, in the colour of the text around it. */
export function PlayMark({ size = 15 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="currentColor">
      <path d="M4.2 2.3a1 1 0 0 0-.5.9v17.6a1 1 0 0 0 .5.9l9.4-9.7-9.4-9.7zm10.7 8.4 2.9-3-9.1-5.2 6.2 8.2zm0 2.6-6.2 8.2 9.1-5.2-2.9-3zm1.3-1.3 3.3-1.9c.7-.4.7-1.4 0-1.8l-3.3-1.9-2 2.8 2 2.8z" />
    </svg>
  );
}
