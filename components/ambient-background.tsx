export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_15%_8%,rgba(147,51,234,0.22),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(50%_45%_at_90%_85%,rgba(139,92,246,0.18),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(40%_40%_at_55%_45%,rgba(217,70,239,0.08),transparent_60%)]" />
    </div>
  );
}

export function Grain() {
  return <div aria-hidden className="grain" />;
}
