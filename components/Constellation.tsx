import { cn } from "@/lib/utils";

type ConstellationProps = {
  className?: string;
  count?: number;
  seed?: number;
};

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function Constellation({
  className,
  count = 28,
  seed = 42,
}: ConstellationProps) {
  const dots = Array.from({ length: count }, (_, i) => {
    const r1 = seededRandom(seed + i * 7.3);
    const r2 = seededRandom(seed + i * 13.1);
    const r3 = seededRandom(seed + i * 3.7);
    return {
      id: i,
      left: `${r1 * 100}%`,
      top: `${r2 * 100}%`,
      size: r3 > 0.85 ? 3 : 2,
      delay: `${r3 * 4}s`,
      duration: `${3 + r1 * 3}s`,
    };
  });

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {dots.map((dot) => (
        <span
          key={dot.id}
          className="absolute rounded-full bg-gold/40"
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
            animation: `float ${dot.duration} ease-in-out ${dot.delay} infinite`,
          }}
        />
      ))}
      <span
        className="absolute right-[12%] top-[18%] text-gold/60"
        style={{ animation: "sparkle 3s ease-in-out infinite" }}
      >
        ✦
      </span>
      <span
        className="absolute bottom-[22%] left-[8%] text-lumos/40 text-xs"
        style={{ animation: "sparkle 4s ease-in-out 1s infinite" }}
      >
        ✦
      </span>
    </div>
  );
}
