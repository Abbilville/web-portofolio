import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-xl font-medium transition-colors duration-150 active:scale-[0.98]",
                    "disabled:cursor-not-allowed disabled:opacity-50",
                    {
                        "bg-foreground text-background hover:opacity-90": variant === "primary",
                        "border border-border bg-surface text-foreground hover:border-border-strong hover:bg-surface-hover":
                            variant === "outline",
                        "text-muted-foreground hover:bg-muted hover:text-foreground": variant === "ghost",

                        "h-9 px-3.5 text-sm": size === "sm",
                        "h-10 px-4 text-sm": size === "md",
                        "h-11 px-5 text-sm": size === "lg"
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
