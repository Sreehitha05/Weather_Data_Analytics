export default function Home() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center rounded-card border border-dashed border-border/70 bg-card/80 p-8 text-center shadow-sm">
      <div className="max-w-md space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Home workspace</p>
        <h1 className="text-2xl font-semibold text-foreground">Your dashboard shell is ready.</h1>
        <p className="text-sm text-muted-foreground">
          The main navigation, topbar, and breadcrumb strip are now rendered around a blank content canvas.
        </p>
      </div>
    </div>
  );
}
