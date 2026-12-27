"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
    ArrowUpRight,
    Brain,
    Clock,
    Code2,
    Database,
    MapPin,
    Terminal
} from "lucide-react";
import { SiMedium } from "react-icons/si";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { personalInfo } from "@/data/personal";

function JakartaClock() {
    const [timeString, setTimeString] = useState<string>("--:--:--");

    useEffect(() => {
        const formatJakarta = () => {
            const formatter = new Intl.DateTimeFormat("en-GB", {
                timeZone: "Asia/Jakarta",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false
            });
            setTimeString(formatter.format(new Date()));
        };

        formatJakarta();
        const interval = window.setInterval(formatJakarta, 1000);
        return () => window.clearInterval(interval);
    }, []);

    return (
        <span className="font-mono text-2xl font-semibold tracking-tight text-foreground tabular-nums sm:text-3xl">
            {timeString}
            <span className="ml-2 text-xs font-normal text-muted-foreground">WIB</span>
        </span>
    );
}

export function About() {
    return (
        <section id="about" className="border-t border-border/60 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
                <Reveal>
                    <div className="mb-10 max-w-2xl">
                        <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            About
                        </h2>
                        <p className="mt-2.5 text-base text-muted-foreground">
                            A quick snapshot of what I build, where I work, and how I think about software.
                        </p>
                    </div>
                </Reveal>

                {/* Varied Asymmetric Bento Grid */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                    {/* Tile 1: Wide Bio & Engineering Focus (7 cols) */}
                    <Reveal delay={0.04} className="md:col-span-7">
                        <SpotlightCard className="h-full">
                            <div className="flex h-full flex-col justify-between gap-6">
                                <div>
                                    <h3 className="text-lg font-semibold text-foreground">
                                        Systems-minded engineer bridging backend &amp; applied AI
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
                                        {personalInfo.about}
                                    </p>
                                </div>

                                <div className="grid gap-2.5 sm:grid-cols-3">
                                    <div className="flex items-center gap-2.5 rounded-xl border border-border bg-background/60 px-3 py-2.5">
                                        <Code2 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                                        <span className="text-xs font-medium text-foreground">
                                            Backend &amp; Systems
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2.5 rounded-xl border border-border bg-background/60 px-3 py-2.5">
                                        <Brain className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                                        <span className="text-xs font-medium text-foreground">
                                            Production AI &amp; MCP
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2.5 rounded-xl border border-border bg-background/60 px-3 py-2.5">
                                        <Database className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                                        <span className="text-xs font-medium text-foreground">
                                            Data &amp; Pipelines
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </SpotlightCard>
                    </Reveal>

                    {/* Tile 2: Live Jakarta Time & Location (5 cols) */}
                    <Reveal delay={0.08} className="md:col-span-5">
                        <SpotlightCard className="h-full">
                            <div className="flex h-full flex-col justify-between gap-6">
                                <div className="flex items-center justify-between">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                                        <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                                        Jakarta, Indonesia
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                                        Open to roles
                                    </span>
                                </div>

                                <div>
                                    <div className="mb-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                        <span>Local Time (UTC+7)</span>
                                    </div>
                                    <JakartaClock />
                                </div>

                                <p className="text-xs leading-relaxed text-muted-foreground">
                                    Available for full-time Software Engineering, Backend, Full-Stack, and AI Engineering opportunities.
                                </p>
                            </div>
                        </SpotlightCard>
                    </Reveal>

                    {/* Tile 3: Currently Building @ Telkom Indonesia (5 cols) */}
                    <Reveal delay={0.12} className="md:col-span-5">
                        <SpotlightCard className="h-full">
                            <div className="flex h-full flex-col justify-between gap-4">
                                <div className="flex items-center justify-between gap-2">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-muted text-accent">
                                        <Terminal className="h-4 w-4" aria-hidden="true" />
                                    </div>
                                    <Badge variant="accent">Current Role</Badge>
                                </div>

                                <div>
                                    <h3 className="text-base font-semibold text-foreground">
                                        PT Telekomunikasi Indonesia
                                    </h3>
                                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                        Building multi-repository MCP servers, Go + Tree-sitter knowledge graph indexers, and BPMN workflows on CaseFlux.
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-1.5">
                                    {["Go", "MCP", "Tree-sitter", "BPMN"].map((t) => (
                                        <Badge key={t} translate="no">
                                            {t}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </SpotlightCard>
                    </Reveal>

                    {/* Tile 4: Universitas Indonesia Academic & Teaching (4 cols) */}
                    <Reveal delay={0.16} className="md:col-span-4">
                        <SpotlightCard className="h-full">
                            <div className="flex h-full flex-col justify-between gap-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white p-1.5">
                                        <Image
                                            src="/images/education/universitas-indonesia.png"
                                            alt="Universitas Indonesia crest"
                                            width={32}
                                            height={32}
                                            className="h-full w-full object-contain"
                                        />
                                    </div>
                                    <span className="font-mono text-xs font-medium text-accent tabular-nums">
                                        GPA 3.93 / 4.00
                                    </span>
                                </div>

                                <div>
                                    <h3 className="text-base font-semibold text-foreground">
                                        Universitas Indonesia
                                    </h3>
                                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                        B.Sc. Computer Science graduate and Teaching Assistant across 10 undergraduate CS courses.
                                    </p>
                                </div>

                                <p className="font-mono text-[11px] text-muted-foreground tabular-nums">
                                    Class of 2026 · Fasilkom UI
                                </p>
                            </div>
                        </SpotlightCard>
                    </Reveal>

                    {/* Tile 5: Technical Writing on Medium (3 cols) */}
                    <Reveal delay={0.2} className="md:col-span-3">
                        <a
                            href="https://medium.com/@Abbilville"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block h-full"
                        >
                            <SpotlightCard className="group/medium h-full">
                                <div className="flex h-full flex-col justify-between gap-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-muted text-foreground">
                                            <SiMedium className="h-4 w-4" aria-hidden="true" />
                                        </div>
                                        <ArrowUpRight
                                            className="h-4 w-4 text-muted-foreground transition-transform duration-150 group-hover/medium:translate-x-0.5 group-hover/medium:-translate-y-0.5 group-hover/medium:text-accent"
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <div>
                                        <h3 className="text-base font-semibold text-foreground">
                                            Technical Writing
                                        </h3>
                                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                            Engineering notes &amp; system write-ups on Medium.
                                        </p>
                                    </div>

                                    <span className="font-mono text-[11px] text-accent">
                                        @Abbilville
                                    </span>
                                </div>
                            </SpotlightCard>
                        </a>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
