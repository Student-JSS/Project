export default function Header({ children }) {
  return (
    <header className="relative bg-gradient-to-b from-zinc-700 to-zinc-900 shadow-2xl">
      {/* Binder rings - spiral style */}
      <div className="flex justify-center gap-8 px-8 py-3">
        {[...Array(7)].map((_, i) => (
          <div
            key={i}
            className="w-8 h-10 rounded-full bg-gradient-to-b from-zinc-400 to-zinc-600 shadow-lg ring-2 ring-zinc-600/50"
          />
        ))}
      </div>

      {/* Top bar with spiral holes effect */}
      <div className="flex justify-center gap-1 px-4 pb-2">
        {[...Array(21)].map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-zinc-800 shadow-inner"
          />
        ))}
      </div>

      {/* Header content */}
      <div className="px-6 pb-6">
        {children}
      </div>
    </header>
  );
}