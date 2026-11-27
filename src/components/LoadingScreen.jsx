const LoadingScreen = () => (
  <div className="fixed inset-0 z-[100] grid place-items-center bg-background">
    <div role="status" className="flex flex-col items-center gap-4">
      <div aria-hidden="true" className="relative grid size-20 place-items-center">
        <span className="absolute inset-0 rounded-full border-2 border-border border-t-primary motion-safe:animate-spin" />
        <span className="grid size-12 place-items-center rounded-xl bg-primary font-display text-lg font-extrabold text-[hsl(var(--on-accent))]">jm.</span>
      </div>
      <span className="text-sm font-medium text-foreground">Loading portfolio…</span>
    </div>
  </div>
);

export default LoadingScreen;
