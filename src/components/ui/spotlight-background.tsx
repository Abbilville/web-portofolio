"use client";

import { useEffect, useRef } from "react";

export function SpotlightBackground() {
    const spotlightRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const finePointer = window.matchMedia("(pointer: fine)").matches;
        if (reducedMotion || !finePointer) return;

        let rafId: number | null = null;
        let x = window.innerWidth * 0.5;
        let y = 260;

        const updatePosition = () => {
            rafId = null;
            if (!spotlightRef.current) return;
            spotlightRef.current.style.background = `radial-gradient(620px circle at ${x}px ${y}px, var(--spotlight-color), transparent 70%)`;
        };

        const onPointerMove = (e: PointerEvent) => {
            x = e.clientX;
            y = e.clientY;
            if (rafId === null) {
                rafId = window.requestAnimationFrame(updatePosition);
            }
        };

        updatePosition();
        window.addEventListener("pointermove", onPointerMove, { passive: true });
        return () => {
            if (rafId !== null) window.cancelAnimationFrame(rafId);
            window.removeEventListener("pointermove", onPointerMove);
        };
    }, []);

    return (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            {/* Subtle dot-matrix grid with vignette fade */}
            <div
                className="bg-dot-grid absolute inset-0"
                style={{
                    maskImage:
                        "radial-gradient(ellipse 85% 75% at 50% 22%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 65%, transparent 100%)",
                    WebkitMaskImage:
                        "radial-gradient(ellipse 85% 75% at 50% 22%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 65%, transparent 100%)"
                }}
            />

            {/* Quiet top horizon ambient sky glow */}
            <div
                className="absolute -top-48 left-1/2 h-[440px] w-[900px] -translate-x-1/2 rounded-full opacity-70 blur-3xl"
                style={{
                    background:
                        "radial-gradient(circle, var(--spotlight-color) 0%, transparent 70%)"
                }}
            />

            {/* Interactive cursor-tracking spotlight */}
            <div
                ref={spotlightRef}
                className="absolute inset-0 transition-opacity duration-300"
            />
        </div>
    );
}
