/** Fine interlaced waves, like the security print on a real pass. Computed once. */
const guilloche = Array.from({ length: 18 }, (_, line) => {
  const points = Array.from({ length: 41 }, (_, step) => {
    const x = step * 12;
    const y = 40 + line * 14 + Math.sin(x / 38 + line * 0.42) * 22;
    return `${x},${y.toFixed(1)}`;
  });
  return `M${points.join(" L")}`;
});

export function SecurityPrint() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 480 320"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-3/4 w-full"
    >
      {guilloche.map((d, index) => (
        <path
          key={index}
          d={d}
          fill="none"
          stroke="white"
          strokeOpacity={0.07}
          strokeWidth={0.75}
        />
      ))}
    </svg>
  );
}
