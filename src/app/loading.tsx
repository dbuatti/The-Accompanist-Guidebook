export default function Loading() {
  return (
    <div role="status" className="flex min-h-[60vh] items-center justify-center">
      <div aria-hidden="true" className="h-8 w-8 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
      <span className="sr-only">Loading page…</span>
    </div>
  );
}
