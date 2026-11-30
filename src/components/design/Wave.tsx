import { cn } from "@/lib/utils";

/**
 * Curved hand-off between two section colours, in the same visual language as
 * the VndlyStack landing page. `from` / `to` / `back` are Tailwind fill classes
 * (e.g. "fill-ink") so light and dark themes both work.
 */
export function Wave({
  fromClass,
  toClass,
  backClass,
  flip,
  className,
}: {
  fromClass: string;
  toClass: string;
  backClass?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div aria-hidden className={cn("relative -mb-px h-16 w-full sm:h-24 lg:h-28", fromClass, className)}>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={cn("absolute inset-0 h-full w-full", flip && "-scale-x-100")}
      >
        {backClass && (
          <path d="M0,46 C260,4 520,10 760,44 C1010,80 1240,70 1440,30 L1440,120 L0,120 Z" className={backClass} />
        )}
        <path d="M0,92 C300,24 610,30 860,70 C1090,106 1290,96 1440,66 L1440,120 L0,120 Z" className={toClass} />
      </svg>
    </div>
  );
}
