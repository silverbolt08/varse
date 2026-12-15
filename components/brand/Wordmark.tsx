/** The word Varse in Tanker, printed like a stamp impression. Text, so it reads and scales. */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span aria-label="Varse" role="img" className={`font-display leading-none tracking-[0.01em] ${className}`}>
      Varse
    </span>
  );
}
