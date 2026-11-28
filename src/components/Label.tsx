/** Mono status label, like a line on a dispatch screen. */
export default function Label({ children, code, dark = false, className = '' }: { children: React.ReactNode; code?: string; dark?: boolean; className?: string }) {
  return (
    <p className={`label flex items-center gap-2.5 ${dark ? 'text-white/70' : 'text-steel'} ${className}`}>
      <span aria-hidden="true" className={`inline-block h-2 w-2 rounded-full ${dark ? 'bg-signal' : 'bg-radio'}`} />
      {code && <span className={dark ? 'text-signal' : 'text-radio'}>{code}</span>}
      {children}
    </p>
  );
}
