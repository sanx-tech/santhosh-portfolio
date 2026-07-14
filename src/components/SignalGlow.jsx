/**
 * SignalGlow — ambient blurred gradient blobs used behind hero/section
 * content. Colored from the accent palette so they read as "signal glow"
 * rather than generic decoration.
 */
export default function SignalGlow({ className = "" }) {
  return (
    <div className={`absolute inset-0 -z-10 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      <div
        className="absolute -top-32 -left-24 w-[28rem] h-[28rem] rounded-full opacity-25 blur-[100px] animate-float"
        style={{ background: "radial-gradient(circle, var(--color-mint), transparent 70%)" }}
      />
      <div
        className="absolute top-1/3 -right-32 w-[24rem] h-[24rem] rounded-full opacity-20 blur-[110px] animate-float"
        style={{ background: "radial-gradient(circle, var(--color-amber), transparent 70%)", animationDelay: "1.5s" }}
      />
      <div
        className="absolute bottom-0 left-1/4 w-[20rem] h-[20rem] rounded-full opacity-15 blur-[100px] animate-float"
        style={{ background: "radial-gradient(circle, var(--color-mint-dim), transparent 70%)", animationDelay: "3s" }}
      />
    </div>
  );
}
