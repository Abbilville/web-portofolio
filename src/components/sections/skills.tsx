"use client";

import type { IconType } from "react-icons";
import {
    SiAmazonwebservices,
    SiApachekafka,
    SiClaude,
    SiCplusplus,
    SiDjango,
    SiDocker,
    SiExpress,
    SiFfmpeg,
    SiFigma,
    SiGit,
    SiGo,
    SiGooglecloud,
    SiGoogleearth,
    SiHuggingface,
    SiJavascript,
    SiKubernetes,
    SiLinux,
    SiMongodb,
    SiNextdotjs,
    SiNodedotjs,
    SiOpencv,
    SiOpenjdk,
    SiOpensearch,
    SiPostgresql,
    SiPython,
    SiPytorch,
    SiReact,
    SiRust,
    SiScikitlearn,
    SiSpringboot,
    SiTailwindcss,
    SiTypescript,
    SiVite,
    SiVuedotjs
} from "react-icons/si";
import { Reveal } from "@/components/ui/reveal";

interface TechItem {
    name: string;
    icon: IconType;
    brandColor: string;
}

const ROW_ONE: TechItem[] = [
    { name: "Go", icon: SiGo, brandColor: "#00ADD8" },
    { name: "C++", icon: SiCplusplus, brandColor: "#00599C" },
    { name: "Java", icon: SiOpenjdk, brandColor: "#EA2D2E" },
    { name: "Python", icon: SiPython, brandColor: "#3776AB" },
    { name: "Rust", icon: SiRust, brandColor: "#F97316" },
    { name: "Spring Boot", icon: SiSpringboot, brandColor: "#6DB33F" },
    { name: "Node.js", icon: SiNodedotjs, brandColor: "#339933" },
    { name: "Express", icon: SiExpress, brandColor: "#38BDF8" },
    { name: "Django", icon: SiDjango, brandColor: "#44B78B" },
    { name: "PostgreSQL", icon: SiPostgresql, brandColor: "#4169E1" },
    { name: "Apache Kafka", icon: SiApachekafka, brandColor: "#38BDF8" },
    { name: "OpenSearch", icon: SiOpensearch, brandColor: "#005EB8" },
    { name: "MongoDB", icon: SiMongodb, brandColor: "#47A248" },
    { name: "FFmpeg", icon: SiFfmpeg, brandColor: "#007808" }
];

const ROW_TWO: TechItem[] = [
    { name: "PyTorch", icon: SiPytorch, brandColor: "#EE4C2C" },
    { name: "HuggingFace", icon: SiHuggingface, brandColor: "#FFD21E" },
    { name: "Claude / Bedrock", icon: SiClaude, brandColor: "#D97757" },
    { name: "OpenCV", icon: SiOpencv, brandColor: "#5C3EE8" },
    { name: "Scikit-learn", icon: SiScikitlearn, brandColor: "#F7931E" },
    { name: "Google Earth Engine", icon: SiGoogleearth, brandColor: "#4285F4" },
    { name: "React", icon: SiReact, brandColor: "#61DAFB" },
    { name: "Next.js", icon: SiNextdotjs, brandColor: "#38BDF8" },
    { name: "TypeScript", icon: SiTypescript, brandColor: "#3178C6" },
    { name: "JavaScript", icon: SiJavascript, brandColor: "#F7DF1E" },
    { name: "Vue.js", icon: SiVuedotjs, brandColor: "#4FC08D" },
    { name: "Tailwind CSS", icon: SiTailwindcss, brandColor: "#06B6D4" },
    { name: "Vite", icon: SiVite, brandColor: "#646CFF" },
    { name: "AWS", icon: SiAmazonwebservices, brandColor: "#FF9900" },
    { name: "Google Cloud", icon: SiGooglecloud, brandColor: "#4285F4" },
    { name: "Docker", icon: SiDocker, brandColor: "#2496ED" },
    { name: "Kubernetes", icon: SiKubernetes, brandColor: "#326CE5" },
    { name: "Linux", icon: SiLinux, brandColor: "#FCC624" },
    { name: "Git", icon: SiGit, brandColor: "#F05032" },
    { name: "Figma", icon: SiFigma, brandColor: "#F24E1E" }
];

function TechPill({ item }: { item: TechItem }) {
    const Icon = item.icon;
    return (
        <div
            translate="no"
            style={{ "--brand": item.brandColor } as React.CSSProperties}
            className="group/pill flex shrink-0 items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface-hover"
        >
            <Icon
                aria-hidden="true"
                className="h-5 w-5 text-muted-foreground transition-colors duration-200 group-hover/pill:text-[var(--brand)]"
            />
            <span className="whitespace-nowrap text-sm font-medium text-foreground/90 transition-colors group-hover/pill:text-foreground">
                {item.name}
            </span>
        </div>
    );
}

export function Skills() {
    return (
        <section id="skills" className="border-t border-border/60 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
                <Reveal>
                    <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                        <div className="max-w-2xl">
                            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                                Tech Stack
                            </h2>
                            <p className="mt-2.5 text-base text-muted-foreground">
                                Languages, frameworks, AI tooling, and infrastructure I build with every day.
                            </p>
                        </div>
                        <p className="font-mono text-xs text-muted-foreground">
                            Hover to pause &amp; inspect
                        </p>
                    </div>
                </Reveal>
            </div>

            {/* Dual-Row Opposing Infinite Brand-Icon Marquee */}
            <div className="marquee-group marquee-mask mx-auto max-w-[1400px] space-y-4 overflow-hidden py-2">
                {/* Row 1: Leftward stream */}
                <div className="flex w-max gap-3.5 animate-marquee-left">
                    {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
                        <TechPill key={`r1-${item.name}-${idx}`} item={item} />
                    ))}
                </div>

                {/* Row 2: Rightward stream */}
                <div className="flex w-max gap-3.5 animate-marquee-right">
                    {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
                        <TechPill key={`r2-${item.name}-${idx}`} item={item} />
                    ))}
                </div>
            </div>

            {/* Subtle engineering concepts line underneath */}
            <div className="mx-auto mt-8 max-w-6xl px-6 lg:px-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground/80">
                        Also working with:
                    </span>
                    {[
                        "Model Context Protocol (MCP)",
                        "Tree-sitter AST",
                        "BPMN / Low-Code",
                        "RAG",
                        "Diffusion Models & GANs",
                        "RDF Knowledge Graphs",
                        "Test-Driven Development (TDD)",
                        "SOLID Principles"
                    ].map((concept) => (
                        <span
                            key={concept}
                            className="rounded-full border border-border/80 bg-surface/60 px-2.5 py-0.5 text-xs text-muted-foreground"
                        >
                            {concept}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
