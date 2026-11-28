/** Signature: radar rings pulsing out from a lime dot (decorative). */
export default function Radar({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`radar pointer-events-none ${className}`}>
      <span /><span /><span />
      <i className="absolute left-1/2 top-1/2 block h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal shadow-[0_0_24px_6px_rgba(212,255,58,.55)]" />
    </div>
  );
}
