"use client";

import { useRef, type HTMLAttributes, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
    hover?: boolean;
}

export function SpotlightCard({
    className,
    hover = true,
    children,
    onMouseMove,
    ...props
}: SpotlightCardProps) {
    const cardRef = useRef<HTMLDivElement | null>(null);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (cardRef.current) {
            const rect = cardRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            cardRef.current.style.setProperty("--mx", `${x}px`);
            cardRef.current.style.setProperty("--my", `${y}px`);
        }
        onMouseMove?.(e);
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            className={cn(
                "group/card relative overflow-hidden rounded-2xl border border-border bg-surface p-6 backdrop-blur-sm transition-colors duration-200",
                hover && "hover:border-border-strong hover:bg-surface-hover",
                className
            )}
            {...props}
        >
            {/* Subtle cursor-following inner sheen */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
                style={{
                    background:
                        "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), var(--card-spotlight), transparent 65%)"
                }}
            />
            <div className="relative z-10 h-full">{children}</div>
        </div>
    );
}
