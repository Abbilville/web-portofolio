"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
    children: ReactNode;
    delay?: number;
    y?: number;
    className?: string;
}

export function Reveal({ children, delay = 0, y = 16, className }: RevealProps) {
    const prefersReducedMotion = useReducedMotion();

    if (prefersReducedMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            initial={{ opacity: 0.001, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
                type: "spring",
                bounce: 0,
                duration: 0.5,
                delay
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
