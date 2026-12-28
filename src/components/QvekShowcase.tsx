import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { QVEK_KINDS } from "@/lib/qvek";
import { cn } from "@/lib/utils";

/** Pick a business; see the problem it has today, what QVEK does about it, and the real screen. */
export function QvekShowcase() {
  const [id, setId] = useState(QVEK_KINDS[0].id);
  const now = QVEK_KINDS.find((k) => k.id === id) ?? QVEK_KINDS[0];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
      <div>
        <div role="group" aria-label="See QVEK for" className="flex flex-wrap gap-2.5">
          {QVEK_KINDS.map((k) => (
            <button
              key={k.id}
              aria-pressed={k.id === id}
              onClick={() => setId(k.id)}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors",
                k.id === id ? "border-white bg-white text-[#1A0B3B]" : "border-white/20 text-white/80 hover:border-white/50 hover:text-white",
              )}
            >
              <k.icon className="h-4 w-4" aria-hidden />
              {k.label}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-9 lg:min-h-[330px]">
          <p className="text-sm font-semibold text-white/60">Today</p>
          <p className="mt-1 text-lg leading-relaxed text-white/75">{now.before}</p>
          <p className="mt-6 text-sm font-semibold text-sun">With QVEK</p>
          <p className="mt-1 font-display text-2xl font-bold leading-snug sm:text-3xl">{now.after}</p>
          <ul className="mt-6 space-y-3">
            {now.gets.map((g) => (
              <li key={g} className="flex gap-3 text-white/85">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary"><Check className="h-3 w-3" strokeWidth={3} aria-hidden /></span>
                {g}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[300px]">
        <div className="overflow-hidden rounded-[2.2rem] border-[7px] border-[#2b1a4d] bg-white shadow-[0_30px_80px_-20px_hsl(270_99%_45%/0.6)]">
          <div className="relative aspect-[780/1500]">
            <AnimatePresence initial={false}>
              <motion.img
                key={now.id} src={now.screen} alt={now.alt} width={780} height={1600} loading="lazy"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-white/50">Real screens with sample data</p>
      </div>
    </div>
  );
}
