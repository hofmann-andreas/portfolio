"use client";

import { type CSSProperties, useId, useState } from "react";

import { formatChf, projectGrowth, START_AMOUNT, YEARS } from "../../util/growth";

const MONTHLY = { min: 0, max: 1000, step: 50, initial: 500 };
const RATE = { min: 0, max: 8, step: 0.5, initial: 7 };

const total = ({ paidIn, interest }: { paidIn: number; interest: number }) => paidIn + interest;
const HIGHEST_BALANCE = total(projectGrowth(MONTHLY.max, RATE.max)[YEARS - 1]);

const intro = `after ${YEARS} years, starting with ${formatChf(START_AMOUNT)}.`;
const overtakesIn = (year: number) => `From year ${year}, interest outweighs what you put in.`;

interface SliderProps {
  label: string;
  value: number;
  valueText: string;
  range: { min: number; max: number; step: number };
  onChange: (value: number) => void;
}

function Slider({ label, value, valueText, range, onChange }: SliderProps) {
  const id = useId();

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
        <label htmlFor={id} className="text-muted-foreground">
          {label}
        </label>
        <span aria-hidden="true" className="tabular-nums">
          {valueText}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={range.min}
        max={range.max}
        step={range.step}
        value={value}
        aria-valuetext={valueText}
        onChange={(event) => onChange(Number(event.target.value))}
        className="growth-slider mt-1 h-8 w-full cursor-pointer rounded-md focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none"
      />
    </div>
  );
}

/** A working miniature of the Investment Calculator, with its chart built from 3D bars. */
export function GrowthDemo() {
  const [monthly, setMonthly] = useState(MONTHLY.initial);
  const [rate, setRate] = useState(RATE.initial);

  const years = projectGrowth(monthly, rate);
  const last = years[YEARS - 1];
  const endBalance = total(last);
  const overtakes = years.find(({ interest, paidIn }) => interest > paidIn);

  // Bars are to scale with each other. The chart as a whole grows with the square root of
  // the end balance, so small plans stay readable next to the largest one.
  const unit = Math.sqrt(endBalance / HIGHEST_BALANCE) / endBalance;

  return (
    <div className="flex h-full flex-col">
      <output className="block">
        <span className="block text-[28px] leading-tight font-medium tracking-[-0.02em] tabular-nums md:text-4xl">
          {formatChf(endBalance)}
        </span>
        <span className="mt-1 grid text-sm text-muted-foreground tabular-nums *:col-start-1 *:row-start-1">
          <span>
            {intro}{" "}
            {overtakes
              ? overtakesIn(overtakes.year)
              : "What you put in stays ahead of the interest."}
          </span>
          {/* Reserves the lines of the longest sentence, so the card keeps its height. */}
          <span className="invisible" aria-hidden="true">
            {intro} {overtakesIn(YEARS)}
          </span>
        </span>
      </output>

      <div aria-hidden="true" className="growth-stage flex-1">
        <div className="growth-scene">
          <div className="growth-floor" />
          {years.map(({ year, paidIn, interest }) => (
            <div key={year} className="growth-bar" style={{ "--i": year } as CSSProperties}>
              <div
                className="growth-block growth-paid"
                style={{ transform: `scaleY(${(paidIn * unit).toFixed(4)})` }}
              >
                <span className="growth-side" />
              </div>
              <div
                className="growth-block growth-interest"
                style={{
                  transform: `translateY(${(-paidIn * unit * 100).toFixed(2)}%) scaleY(${(interest * unit).toFixed(4)})`,
                }}
              >
                <span className="growth-side" />
                <span className="growth-top" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="grid gap-y-1 text-xs text-muted-foreground tabular-nums md:text-sm"
      >
        <span className="flex items-center gap-2">
          <span className="growth-paid h-2.5 w-2.5 rounded-xs" />
          You put in {formatChf(last.paidIn)}
        </span>
        <span className="flex items-center gap-2">
          <span className="growth-interest h-2.5 w-2.5 rounded-xs" />
          Interest {formatChf(last.interest)}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-x-6 md:gap-x-8">
        <Slider
          label="Monthly"
          value={monthly}
          valueText={formatChf(monthly)}
          range={MONTHLY}
          onChange={setMonthly}
        />
        <Slider
          label="Return"
          value={rate}
          valueText={`${rate.toFixed(1)}% a year`}
          range={RATE}
          onChange={setRate}
        />
      </div>
    </div>
  );
}
