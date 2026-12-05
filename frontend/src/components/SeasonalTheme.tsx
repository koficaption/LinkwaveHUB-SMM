import { usePublicSettings } from "@/components/ContactLinks";

const SNOWFLAKES = Array.from({ length: 36 }, (_, index) => ({
  id: index,
  left: (index * 37) % 100,
  size: 4 + (index % 4) * 2,
  duration: 9 + (index % 7) * 1.4,
  delay: -((index * 1.3) % 12),
  opacity: 0.45 + (index % 5) * 0.11,
}));

export function SeasonalTheme() {
  const settings = usePublicSettings();
  if (settings.data?.seasonal?.christmasMode !== true) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden motion-reduce:hidden">
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className="absolute top-[-10%] block rounded-full bg-white"
          style={{
            left: `${flake.left}%`,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animation: `snowfall ${flake.duration}s linear ${flake.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
