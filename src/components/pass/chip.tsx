/** A steel contact chip drawn in code, so the card reads as a pass at a glance. */
export function Chip() {
  return (
    <span aria-hidden="true" className="pass-chip relative block h-8 w-10 rounded-md">
      <span className="absolute inset-x-0 top-1/3" />
      <span className="absolute inset-x-0 top-2/3" />
      <span className="absolute inset-y-0 left-1/2" />
    </span>
  );
}
