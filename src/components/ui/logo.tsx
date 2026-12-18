import Image from "next/image";

export function Logo({ tone = "colour" }: { tone?: "colour" | "white" }) {
  return (
    <Image
      src={`/assembly-engine-wordmark-${tone}.svg`}
      alt="assembly engine."
      width={176}
      height={22}
      unoptimized
      loading="eager"
    />
  );
}
