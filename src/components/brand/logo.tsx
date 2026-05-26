import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "full" | "mark";
  /** Use the dark-text version for light backgrounds. Default: light (white wordmark) for the dark site. */
  tone?: "light" | "dark";
  priority?: boolean;
};

const FULL_RATIO = 1600 / 384;
const MARK_RATIO = 1024 / 864;

export function Logo({
  className,
  variant = "full",
  tone = "light",
  priority,
}: LogoProps) {
  if (variant === "mark") {
    const size = 32;
    return (
      <Image
        src="/brand/mufin-mark.png"
        alt="Logo mufin — plataformas fintech y smart city"
        width={size}
        height={Math.round(size / MARK_RATIO)}
        priority={priority}
        className={cn("h-8 w-auto", className)}
      />
    );
  }

  const src =
    tone === "light"
      ? "/brand/mufin-logo-light.png"
      : "/brand/mufin-logo-dark.png";
  const height = 32;

  return (
    <Image
      src={src}
      alt="mufin"
      width={Math.round(height * FULL_RATIO)}
      height={height}
      priority={priority}
      className={cn("h-7 w-auto sm:h-8", className)}
    />
  );
}
