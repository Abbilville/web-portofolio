"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxItem {
    src: string;
    alt: string;
    caption?: string;
}

interface LightboxModalProps {
    open: boolean;
    title: string;
    items: LightboxItem[];
    initialIndex?: number;
    onClose: () => void;
}

function LightboxContent({
    title,
    items,
    initialIndex,
    onClose
}: {
    title: string;
    items: LightboxItem[];
    initialIndex: number;
    onClose: () => void;
}) {
    const [index, setIndex] = useState(initialIndex);
    const prefersReducedMotion = useReducedMotion();
    const current = items[index] ?? items[0];

    const prev = useCallback(() => {
        setIndex((i) => (i === 0 ? items.length - 1 : i - 1));
    }, [items.length]);

    const next = useCallback(() => {
        setIndex((i) => (i === items.length - 1 ? 0 : i + 1));
    }, [items.length]);

    useEffect(() => {
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
        };

        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", onKey);
        };
    }, [onClose, prev, next]);

    if (!current) return null;
    const isVideo = /\.(mp4|webm|mov)$/i.test(current.src);

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} media gallery`}
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
        >
            <motion.button
                type="button"
                aria-label="Close gallery"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={onClose}
                className="fixed inset-0 cursor-default bg-black/75 backdrop-blur-sm"
            />

            <motion.div
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 6 }}
                transition={{ type: "spring", bounce: 0, duration: 0.28 }}
                className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl overscroll-contain"
            >
                <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3.5">
                    <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">{title}</p>
                        {items.length > 1 && (
                            <p className="font-mono text-xs text-muted-foreground tabular-nums">
                                {index + 1} / {items.length}
                            </p>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close gallery"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-border-strong hover:bg-surface-hover"
                    >
                        <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                </div>

                <div className="relative flex h-[62vh] min-h-[320px] items-center justify-center bg-muted/40 p-3">
                    {isVideo ? (
                        <video
                            key={current.src}
                            src={current.src}
                            controls
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="h-full w-full rounded-lg object-contain"
                        />
                    ) : (
                        <div className="relative h-full w-full">
                            <Image
                                src={current.src}
                                alt={current.alt}
                                fill
                                sizes="(max-width: 1024px) 100vw, 880px"
                                className="object-contain"
                            />
                        </div>
                    )}

                    {items.length > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={prev}
                                aria-label="Previous image"
                                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/85 text-foreground backdrop-blur-sm transition-transform hover:scale-105"
                            >
                                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                            </button>
                            <button
                                type="button"
                                onClick={next}
                                aria-label="Next image"
                                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/85 text-foreground backdrop-blur-sm transition-transform hover:scale-105"
                            >
                                <ChevronRight className="h-5 w-5" aria-hidden="true" />
                            </button>
                        </>
                    )}
                </div>

                {(current.caption || items.length > 1) && (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3">
                        <p className="text-xs text-muted-foreground">
                            {current.caption || current.alt}
                        </p>
                        {items.length > 1 && (
                            <div className="flex items-center gap-1.5">
                                {items.map((item, i) => (
                                    <button
                                        key={item.src}
                                        type="button"
                                        onClick={() => setIndex(i)}
                                        aria-label={`View media ${i + 1}`}
                                        className={`h-2 rounded-full transition-all ${
                                            i === index
                                                ? "w-6 bg-accent"
                                                : "w-2 bg-border-strong hover:bg-muted-foreground"
                                        }`}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </motion.div>
        </div>
    );
}

export function LightboxModal({
    open,
    title,
    items,
    initialIndex = 0,
    onClose
}: LightboxModalProps) {
    return (
        <AnimatePresence>
            {open && items.length > 0 && (
                <LightboxContent
                    key={`${title}-${initialIndex}`}
                    title={title}
                    items={items}
                    initialIndex={initialIndex}
                    onClose={onClose}
                />
            )}
        </AnimatePresence>
    );
}
