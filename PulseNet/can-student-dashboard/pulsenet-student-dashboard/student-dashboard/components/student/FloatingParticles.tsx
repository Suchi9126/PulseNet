"use client";

export default function FloatingParticles() {
  const dots = Array.from({ length: 18 });
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {dots.map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white/20 blur-[1px]"
          style={{
            left: `${(i * 7) % 100}%`,
            top: `${(i * 11) % 100}%`,
            width: `${2 + (i % 3)}px`,
            height: `${2 + (i % 3)}px`,
            animation: `floaty ${10 + (i % 5)}s linear infinite`,
            opacity: 0.25 + (i % 4) * 0.1,
          }}
        />
      ))}
    </div>
  );
}
