import { Gem } from "lucide-react";

import { cn } from "@/lib/utils";

type BrandProps = {
  inverse?: boolean;
  compact?: boolean;
};

export function Brand({ inverse = false, compact = false }: BrandProps) {
  return (
    <div className="flex items-center gap-3" aria-label="Depósito Joia">
      <span className="grid size-11 shrink-0 -rotate-3 place-items-center rounded-xl bg-accent text-accent-foreground shadow-sm">
        <Gem className="size-6 rotate-3" strokeWidth={2.4} aria-hidden="true" />
      </span>
      <span className="min-w-0 leading-none">
        <span
          className={cn(
            "block font-display text-xl font-extrabold tracking-tight",
            inverse ? "text-ink-foreground" : "text-foreground",
          )}
        >
          DEPÓSITO <span className="text-accent">JOIA</span>
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-1 block text-[10px] font-bold tracking-[0.22em]",
              inverse ? "text-ink-foreground/60" : "text-muted-foreground",
            )}
          >
            COLETA DE ENTULHO
          </span>
        )}
      </span>
    </div>
  );
}
