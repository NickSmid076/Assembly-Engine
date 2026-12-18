/**
 * A dashed connection in a node graph. When it becomes active the line draws
 * itself, and a module with a short trail carries the work along it.
 */
export function Edge({
  className,
  d,
  dot,
  color = "#ffffff",
  dur = 1.2,
}: {
  className: string;
  d: string;
  dot: string;
  color?: string;
  dur?: number;
}) {
  return (
    <>
      <path className={className} d={d} />
      <g style={{ display: dot }}>
        <path className="draw" d={d} pathLength={1} stroke={color} />
        {[0.25, 0.5, 1].map((opacity, i) => (
          <rect
            key={i}
            className="packet"
            x={-3 - i}
            y={-3 - i}
            width={6 + 2 * i}
            height={6 + 2 * i}
            rx="2"
            fill={color}
            opacity={opacity}
            style={{
              offsetPath: `path("${d}")`,
              animationDuration: `${dur}s`,
              animationDelay: `${(2 - i) * 0.07}s`,
            }}
          />
        ))}
      </g>
    </>
  );
}
