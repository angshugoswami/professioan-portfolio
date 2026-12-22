/** The arrow inside primary buttons. */
export function Arrow() {
  return (
    <span className="arrow" aria-hidden>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path
          d="M3.5 10.5 10.5 3.5M5 3.5h5.5V9"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
