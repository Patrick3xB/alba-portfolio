export default function MasonryGrid({ photos }: { photos: any[] }) {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
      {photos.map((p) => (
        <img
          key={p.id}
          src={p.url}
          className="w-full rounded-sm shadow-sm break-inside-avoid hover:opacity-90 transition"
        />
      ))}
    </div>
  );
}
