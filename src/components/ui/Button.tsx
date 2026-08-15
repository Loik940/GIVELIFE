import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "link";
  size?: "sm" | "md" | "lg" | "icon";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-accent text-accent-foreground hover:bg-accent/90": variant === "primary",
            "bg-primary text-primary-foreground hover:bg-primary/90": variant === "secondary",
            "border border-border bg-transparent hover:bg-black/5": variant === "outline",
            "bg-transparent hover:bg-black/5 text-foreground": variant === "ghost",
            "bg-transparent text-accent hover:underline underline-offset-4 font-semibold": variant === "link",
            "h-9 px-4 text-sm": size === "sm",
            "h-12 px-6 py-3 text-base": size === "md",
            "h-14 px-8 py-4 text-lg": size === "lg",
            "h-10 w-10": size === "icon",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button };
