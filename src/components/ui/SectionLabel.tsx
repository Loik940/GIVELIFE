import { cn } from "../../utils";

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <div className="w-8 h-[2px] bg-accent opacity-50 rounded-full" />
      <span className="text-sm font-semibold tracking-wider text-accent uppercase">
        {children}
      </span>
    </div>
  );
}
