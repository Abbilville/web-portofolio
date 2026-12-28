import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: "default" | "accent" | "outline";
}

export function Badge({ className, variant = "default", children, ...props }: BadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
                {
                    "border border-border bg-muted text-muted-foreground": variant === "default",
                    "border border-accent/25 bg-accent-soft text-accent": variant === "accent",
                    "border border-border bg-transparent text-muted-foreground": variant === "outline"
                },
                className
            )}
            {...props}
        >
            {children}
        </span>
    );
}
