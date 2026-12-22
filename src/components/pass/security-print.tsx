import clsx from "clsx";

/** Fine interlaced waves, like the security print on a real pass. Computed once. */
const guilloche = Array.from({ length: 18 }, (_, line) => {
  const points = Array.from({ length: 41 }, (_, step) => {
    const x = step * 12;
    const y = 40 + line * 14 + Math.sin(x / 38 + line * 0.42) * 22;
    return `${x},${y.toFixed(1)}`;
  });
  return `M${points.join(" L")}`;
});

/** Drawn in the current text colour. */
export function SecurityPrint({ className = "h-3/4 text-white/7" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 480 320"
      preserveAspectRatio="none"
      className={clsx("absolute inset-x-0 bottom-0 w-full", className)}
    >
      {guilloche.map((d, index) => (
        <path key={index} d={d} fill="none" stroke="currentColor" strokeWidth={0.75} />
      ))}
    </svg>
  );
}
