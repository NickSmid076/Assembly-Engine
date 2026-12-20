/** Modules flying out of a control, as the reward for a person's approval. */
export function Burst() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2"
    >
      {Array.from({ length: 14 }, (_, i) => {
        const angle = (i / 14) * Math.PI * 2;
        const reach = 60 + ((i * 37) % 50);
        return (
          <span
            key={i}
            className="burst absolute size-2.5 rounded-full bg-signal"
            style={{
              "--x": `${Math.round(Math.cos(angle) * reach)}px`,
              "--y": `${Math.round(Math.sin(angle) * reach)}px`,
            }}
          />
        );
      })}
    </span>
  );
}
