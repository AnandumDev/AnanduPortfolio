export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-[70vh] items-center justify-center px-4"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-white/10 border-t-emerald-500" />
        <span className="font-mono text-xs tracking-widest text-[#A1A1AA]">
          LOADING
        </span>
      </div>
    </div>
  );
}
