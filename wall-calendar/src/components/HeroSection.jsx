export default function HeroSection() {
  return (
    <div className="relative h-48 overflow-hidden">
      {/* Mountain hero image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80')`,
        }}
      />

      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/90 via-zinc-900/40 to-transparent" />

      {/* Decorative frame border */}
      <div className="absolute inset-x-4 bottom-4 top-4 border border-white/20 rounded-sm" />
    </div>
  );
}