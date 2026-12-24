export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
      <div className="skeleton h-44 rounded-xl" />
      <div className="skeleton h-3 w-1/3 rounded" />
      <div className="skeleton h-4 w-5/6 rounded" />
      <div className="skeleton h-3 w-full rounded" />
      <div className="flex justify-between items-center pt-2">
        <div className="skeleton h-5 w-16 rounded" />
        <div className="skeleton h-8 w-24 rounded-xl" />
      </div>
    </div>
  );
}
