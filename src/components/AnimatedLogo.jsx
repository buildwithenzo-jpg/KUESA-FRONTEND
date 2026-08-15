import Image from "next/image";

export default function AnimatedLogo({ variant = "nav", className = "" }) {
  return (
    <span
      className={`kuesa-logo ${variant === "hero" ? "kuesa-logo--hero" : ""} rounded-full ${className}`}
    >
      <Image
        src="/kuesa-logo.png"
        alt="KUESA logo"
        fill
        className="kuesa-logo__img object-contain"
        sizes="200px"
      />
      <span className="kuesa-logo__sweep" aria-hidden="true" />
    </span>
  );
}
