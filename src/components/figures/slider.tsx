import { useId } from "react";

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1">
      <span className="flex items-baseline justify-between gap-4 text-[16px]">
        <label htmlFor={id} className="text-ink-700">
          {label}
        </label>
        <output htmlFor={id} className="text-[20px] font-semibold">
          {value}
          {unit}
        </output>
      </span>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-11 w-full cursor-pointer accent-signal"
      />
    </div>
  );
}
