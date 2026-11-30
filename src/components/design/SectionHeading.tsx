import type { ReactNode } from "react";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  dark,
  className,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <ScrollAnimation
      className={cn(
        "mb-12 md:mb-16 max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <span className={dark ? "eyebrow-pill-dark" : "eyebrow-pill"}>
        <span className={cn("h-1.5 w-1.5 rounded-full", dark ? "bg-sun" : "bg-accent")} />
        {eyebrow}
      </span>
      <h2
        className={cn(
          "mt-5 font-display text-3xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-4xl md:text-5xl",
          dark ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {lead && (
        <p className={cn("mt-5 text-lg leading-relaxed", dark ? "text-white/70" : "text-muted-foreground")}>{lead}</p>
      )}
      {children}
    </ScrollAnimation>
  );
}
