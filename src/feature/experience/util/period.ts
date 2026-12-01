import { ExperienceData, YearMonth } from "../types/experience";

/** "2024-08" → "08.2024", the format used on the CV. */
export function formatYearMonth(value: YearMonth) {
  const [year, month] = value.split("-");
  return `${month.padStart(2, "0")}.${year}`;
}

export function formatPeriod({ start, end }: Pick<ExperienceData, "start" | "end">) {
  return `${formatYearMonth(start)} – ${end ? formatYearMonth(end) : "present"}`;
}

/** Fractional year, so "2024-08" is the start of August 2024. */
export function toYearFraction(value: YearMonth) {
  const [year, month] = value.split("-").map(Number);
  return year + (month - 1) / 12;
}
